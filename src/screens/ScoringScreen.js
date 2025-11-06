import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, ImageBackground } from 'react-native';
import { BlurView } from 'expo-blur';
import Slider from '@react-native-community/slider';
import { useApp } from '../context/AppContext';
import colors from '../theme/colors';

const SCORING_CRITERIA = {
  logo: {
    title: 'Logo Evaluation',
    items: [
      { key: 'creativity', label: 'Reflects Creativity & Innovation' },
      { key: 'thought', label: 'Demonstrates Clear Thought' },
      { key: 'representation', label: 'Clearly Representation of Concept' },
      { key: 'visual', label: 'Visually Appealing' },
      { key: 'memorable', label: 'Distinctive & Memorable' }
    ]
  },
  themeMusic: {
    title: 'Theme Music',
    items: [
      { key: 'relevance', label: 'Relevance to Theme' },
      { key: 'appeal', label: 'Audience Appeal' },
      { key: 'creativity', label: 'Creativity' }
    ]
  },
  presentation: {
    title: 'Presentation',
    items: [
      { key: 'creativity', label: 'Overall Creativity' },
      { key: 'integration', label: 'Integration of Logo & Music' },
      { key: 'clarity', label: 'Content Clarity' },
      { key: 'sync', label: 'Sync with Logo & Music' }
    ]
  }
};

export default function ScoringScreen({ navigation, route }) {
  const { teams, saveScores, getJudgeScores } = useApp();
  const [activeTeam, setActiveTeam] = useState(route?.params?.teamId || teams[0].id);
  const [scores, setScores] = useState({});
  const [expandedSections, setExpandedSections] = useState({
    logo: true,
    themeMusic: false,
    presentation: false
  });

  useEffect(() => {
    // Load existing scores for the active team
    const existingScores = getJudgeScores(activeTeam);
    if (existingScores) {
      setScores(existingScores);
    } else {
      // Initialize with empty scores
      const initialScores = {};
      Object.keys(SCORING_CRITERIA).forEach(category => {
        initialScores[category] = {};
        SCORING_CRITERIA[category].items.forEach(item => {
          initialScores[category][item.key] = 0;
        });
      });
      setScores(initialScores);
    }
  }, [activeTeam, getJudgeScores]);

  const updateScore = (category, key, value) => {
    const newScores = {
      ...scores,
      [category]: {
        ...scores[category],
        [key]: value
      }
    };
    setScores(newScores);
    
    // Auto-save
    saveScores(activeTeam, category, newScores[category]);
  };

  const toggleSection = (section) => {
    setExpandedSections({
      ...expandedSections,
      [section]: !expandedSections[section]
    });
  };

  const getCategoryTotal = (category) => {
    if (!scores[category]) return 0;
    return Object.values(scores[category]).reduce((sum, val) => sum + val, 0);
  };

  const getTotalScore = () => {
    return Object.keys(SCORING_CRITERIA).reduce((sum, category) => {
      return sum + getCategoryTotal(category);
    }, 0);
  };

  const getActiveTeam = () => teams.find(t => t.id === activeTeam);

  return (
    <ImageBackground 
      source={{ uri: 'https://images.unsplash.com/photo-1557683316-973673baf926' }} 
      style={styles.background}
      blurRadius={15}
    >
      <View style={styles.container}>
        {/* Team Tabs */}
        <View style={styles.tabContainer}>
          {teams.map((team) => (
            <TouchableOpacity
              key={team.id}
              style={[
                styles.tab,
                activeTeam === team.id && styles.activeTab,
                { borderColor: team.color }
              ]}
              onPress={() => setActiveTeam(team.id)}
            >
              <Text style={styles.tabLogo}>{team.logo}</Text>
              <Text style={[
                styles.tabText,
                activeTeam === team.id && { color: team.color }
              ]}>
                {team.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <Text style={styles.teamTitle}>Scoring: {getActiveTeam()?.name}</Text>

          {/* Scoring Sections */}
          {Object.entries(SCORING_CRITERIA).map(([categoryKey, category]) => (
            <View key={categoryKey} style={styles.sectionCard}>
              <BlurView intensity={50} tint="dark" style={styles.cardBlur}>
                <TouchableOpacity
                  style={styles.sectionHeader}
                  onPress={() => toggleSection(categoryKey)}
                >
                  <Text style={styles.sectionTitle}>{category.title}</Text>
                  <View style={styles.sectionHeaderRight}>
                    <Text style={styles.sectionTotal}>
                      {getCategoryTotal(categoryKey)}/{(category.items.length * 10)}
                    </Text>
                    <Text style={styles.expandIcon}>
                      {expandedSections[categoryKey] ? '▼' : '▶'}
                    </Text>
                  </View>
                </TouchableOpacity>

                {expandedSections[categoryKey] && (
                  <View style={styles.sectionContent}>
                    {category.items.map((item) => (
                      <View key={item.key} style={styles.scoreItem}>
                        <View style={styles.scoreItemHeader}>
                          <Text style={styles.scoreItemLabel}>{item.label}</Text>
                          <Text style={styles.scoreValue}>
                            {scores[categoryKey]?.[item.key] || 0}/10
                          </Text>
                        </View>
                        <Slider
                          style={styles.slider}
                          minimumValue={0}
                          maximumValue={10}
                          step={0.1}
                          value={scores[categoryKey]?.[item.key] || 0}
                          onValueChange={(value) => updateScore(categoryKey, item.key, value)}
                          minimumTrackTintColor={getActiveTeam()?.color || colors.accent}
                          maximumTrackTintColor="rgba(255,255,255,0.2)"
                          thumbTintColor={getActiveTeam()?.color || colors.accent}
                        />
                      </View>
                    ))}
                  </View>
                )}
              </BlurView>
            </View>
          ))}

          {/* Total Score Summary */}
          <View style={styles.totalCard}>
            <BlurView intensity={50} tint="dark" style={styles.cardBlur}>
              <Text style={styles.totalLabel}>Total Score</Text>
              <Text style={[styles.totalValue, { color: getActiveTeam()?.color || colors.accent }]}>
                {getTotalScore().toFixed(1)}/{(Object.keys(SCORING_CRITERIA).reduce((sum, cat) => sum + SCORING_CRITERIA[cat].items.length, 0) * 10)}
              </Text>
            </BlurView>
          </View>
        </ScrollView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    resizeMode: 'cover',
  },
  container: {
    flex: 1,
    paddingTop: 60,
  },
  tabContainer: {
    flexDirection: 'row',
    paddingHorizontal: 10,
    marginBottom: 20,
    gap: 10,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    borderWidth: 2,
    backgroundColor: colors.glass40,
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: colors.glass60,
  },
  tabLogo: {
    fontSize: 24,
    marginBottom: 5,
  },
  tabText: {
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    fontSize: 12,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  teamTitle: {
    fontSize: 24,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    marginBottom: 20,
    textAlign: 'center',
  },
  sectionCard: {
    borderRadius: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },
  cardBlur: {
    padding: 20,
    backgroundColor: colors.glass50,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    color: colors.textPrimary,
    fontFamily: 'PoppinsBold',
    flex: 1,
  },
  sectionHeaderRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  sectionTotal: {
    fontSize: 16,
    fontFamily: 'PoppinsBold',
  },
  expandIcon: {
    fontSize: 12,
    color: colors.textPrimary,
  },
  sectionContent: {
    marginTop: 15,
  },
  scoreItem: {
    marginBottom: 20,
  },
  scoreItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  scoreItemLabel: {
    fontSize: 14,
    color: colors.textPrimary,
    fontFamily: 'PoppinsRegular',
    flex: 1,
  },
  scoreValue: {
    fontSize: 14,
    fontFamily: 'PoppinsBold',
    marginLeft: 10,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  totalCard: {
    borderRadius: 20,
    marginTop: 20,
    borderWidth: 2,
    borderColor: colors.borderLight,
    overflow: 'hidden',
  },
  totalLabel: {
    fontSize: 18,
    color: colors.textPrimary,
    fontFamily: 'PoppinsRegular',
    textAlign: 'center',
    marginBottom: 10,
  },
  totalValue: {
    fontSize: 36,
    fontFamily: 'PoppinsBold',
    textAlign: 'center',
  },
});
