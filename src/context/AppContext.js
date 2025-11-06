import React, { createContext, useState, useContext, useEffect } from 'react';
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { collection, doc, setDoc, getDocs, query, where, onSnapshot } from 'firebase/firestore';
import { auth, db } from '../screens/config/firebaseConfig';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [judge, setJudge] = useState(null);
  const [teams, setTeams] = useState([
    { id: 'teamA', name: 'Blue', logo: '🔵', color: '#4169E1' },
    { id: 'teamB', name: 'Red', logo: '🔴', color: '#DC143C' },
    { id: 'teamC', name: 'Green', logo: '🟢', color: '#32CD32' }
  ]);
  const [scores, setScores] = useState({});
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  // Calculate leaderboard function - correctly averages across ALL judges
  const calculateLeaderboard = (scoresData, teamsList) => {
    const teamJudgeTotals = {}; // Store each judge's total per team
    
    // Initialize structure: teamId -> { judgeId: totalScore }
    teamsList.forEach(team => {
      teamJudgeTotals[team.id] = {};
    });

    // Aggregate scores from all judges
    Object.entries(scoresData).forEach(([key, categories]) => {
      // Key format: judgeId_teamId
      const parts = key.split('_');
      if (parts.length >= 2) {
        const judgeId = parts[0];
        const teamId = parts[1];
        
        if (teamJudgeTotals[teamId]) {
          // Sum all scores for this judge-team combination across all categories
          let judgeTeamTotal = 0;
          Object.values(categories).forEach(categoryScores => {
            Object.values(categoryScores).forEach(score => {
              judgeTeamTotal += score;
            });
          });
          
          // Store this judge's total for this team
          teamJudgeTotals[teamId][judgeId] = judgeTeamTotal;
        }
      }
    });

    // Calculate averages across all judges for each team
    const leaderboardData = teamsList.map(team => {
      const judgeScores = Object.values(teamJudgeTotals[team.id] || {});
      const judgeCount = judgeScores.length;
      
      // Sum all judge totals for this team
      const totalPoints = judgeScores.reduce((sum, score) => sum + score, 0);
      
      // Calculate average: total points / number of judges
      const avg = judgeCount > 0 ? totalPoints / judgeCount : 0;
      
      return {
        ...team,
        averageScore: avg.toFixed(1),
        totalPoints: Math.round(totalPoints)
      };
    }).sort((a, b) => parseFloat(b.averageScore) - parseFloat(a.averageScore));

    setLeaderboard(leaderboardData);
  };

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        // Fetch judge data
        try {
          const judgeQuery = query(collection(db, 'judges'), where('uid', '==', firebaseUser.uid));
          const judgeSnapshot = await getDocs(judgeQuery);
          if (!judgeSnapshot.empty) {
            setJudge({ id: firebaseUser.uid, ...judgeSnapshot.docs[0].data() });
          } else {
            // Create default judge if not found
            setJudge({ id: firebaseUser.uid, name: firebaseUser.email?.split('@')[0] || 'Judge', uid: firebaseUser.uid });
          }
        } catch (error) {
          console.warn('Error fetching judge data:', error);
          setJudge({ id: firebaseUser.uid, name: firebaseUser.email?.split('@')[0] || 'Judge', uid: firebaseUser.uid });
        }
      } else {
        setUser(null);
        setJudge(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  // Listen to scores in real-time
  useEffect(() => {
    if (!user) {
      setScores({});
      setLeaderboard(teams.map(t => ({ ...t, averageScore: '0.0', totalPoints: 0 })));
      return;
    }

    const unsubscribe = onSnapshot(collection(db, 'scores'), (snapshot) => {
      const scoresData = {};
      snapshot.forEach((doc) => {
        const data = doc.data();
        const key = `${data.judgeId}_${data.teamId}`;
        if (!scoresData[key]) {
          scoresData[key] = {};
        }
        scoresData[key][data.category] = data.scores;
      });
      setScores(scoresData);
      
      // Calculate leaderboard
      calculateLeaderboard(scoresData, teams);
    });

    return unsubscribe;
  }, [user, teams]);

  const login = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      return { success: true, user: userCredential.user };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const saveScores = async (teamId, category, categoryScores) => {
    if (!user) return { success: false, error: 'Not authenticated' };

    try {
      const scoreRef = doc(db, 'scores', `${user.uid}_${teamId}_${category}`);
      await setDoc(scoreRef, {
        judgeId: user.uid,
        teamId,
        category,
        scores: categoryScores,
        timestamp: new Date()
      }, { merge: true });
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const getJudgeScores = (teamId) => {
    if (!user) return null;
    const key = `${user.uid}_${teamId}`;
    return scores[key] || null;
  };

  const value = {
    user,
    judge,
    teams,
    scores,
    leaderboard,
    loading,
    login,
    logout,
    saveScores,
    getJudgeScores
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

