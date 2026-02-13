import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  TextInput,
  Image,
  SafeAreaView,
  StatusBar,
  FlatList,
  Alert
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Tab Navigator
const Tab = createBottomTabNavigator();
const LessonStack = createStackNavigator();
const QuizStack = createStackNavigator();

// Sample data
const LESSONS = [
  {
    id: '1',
    title: 'Introduction to Driving',
    duration: 15,
    category: 'Basics',
    content: 'This lesson covers the fundamentals of driving, including vehicle controls and basic maneuvers.',
    completed: true,
    videoUrl: 'https://example.com/video1'
  },
  {
    id: '2',
    title: 'Understanding Road Signs',
    duration: 20,
    category: 'Rules',
    content: 'Learn to recognize and understand all important road signs and their meanings.',
    completed: true,
    videoUrl: 'https://example.com/video2'
  },
  {
    id: '3',
    title: 'Navigating Intersections',
    duration: 25,
    category: 'Skills',
    content: 'Master the techniques for safely navigating different types of intersections.',
    completed: false,
    videoUrl: 'https://example.com/video3'
  },
  {
    id: '4',
    title: 'Highway Driving',
    duration: 30,
    category: 'Skills',
    content: 'Learn how to safely enter, drive on, and exit highways and freeways.',
    completed: false,
    videoUrl: 'https://example.com/video4'
  },
  {
    id: '5',
    title: 'Parallel Parking',
    duration: 20,
    category: 'Maneuvers',
    content: 'Step-by-step guide to mastering the parallel parking technique.',
    completed: false,
    videoUrl: 'https://example.com/video5'
  },
];

const QUIZ_QUESTIONS = [
  {
    id: '1',
    question: "What does a red traffic light mean?",
    options: ["Slow down", "Stop", "Proceed with caution", "Speed up"],
    correctAnswer: 1
  },
  {
    id: '2',
    question: "When should you use your indicators?",
    options: [
      "Only when turning left",
      "When changing lanes or turning",
      "Only during the day",
      "When you're running late"
    ],
    correctAnswer: 1
  },
  {
    id: '3',
    question: "What is the speed limit in residential areas?",
    options: ["60 km/h", "80 km/h", "50 km/h", "100 km/h"],
    correctAnswer: 2
  },
  {
    id: '4',
    question: "When should you dip your headlights?",
    options: [
      "When approaching other vehicles",
      "Only in heavy rain",
      "When driving in the city",
      "Never"
    ],
    correctAnswer: 0
  },
  {
    id: '5',
    question: "What does a yellow solid line on the road mean?",
    options: [
      "No overtaking",
      "Overtaking allowed with caution",
      "Bus lane",
      "Bicycle lane"
    ],
    correctAnswer: 0
  }
];

// Main App Component
const EDrivingApp = () => {
  const [user, setUser] = useState(null);
  const [lessons, setLessons] = useState(LESSONS);
  const [quizScores, setQuizScores] = useState([]);

  // Load user data from storage on app start
  useEffect(() => {
    loadUserData();
    loadLessons();
    loadQuizScores();
  }, []);

  const loadUserData = async () => {
    try {
      const userData = await AsyncStorage.getItem('user');
      if (userData !== null) {
        setUser(JSON.parse(userData));
      }
    } catch (error) {
      console.error('Error loading user data:', error);
    }
  };

  const loadLessons = async () => {
    try {
      const lessonsData = await AsyncStorage.getItem('lessons');
      if (lessonsData !== null) {
        setLessons(JSON.parse(lessonsData));
      }
    } catch (error) {
      console.error('Error loading lessons:', error);
    }
  };

  const loadQuizScores = async () => {
    try {
      const scoresData = await AsyncStorage.getItem('quizScores');
      if (scoresData !== null) {
        setQuizScores(JSON.parse(scoresData));
      }
    } catch (error) {
      console.error('Error loading quiz scores:', error);
    }
  };

  const saveUserData = async (userData) => {
    try {
      await AsyncStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    } catch (error) {
      console.error('Error saving user data:', error);
    }
  };

  const saveLessons = async (updatedLessons) => {
    try {
      await AsyncStorage.setItem('lessons', JSON.stringify(updatedLessons));
      setLessons(updatedLessons);
    } catch (error) {
      console.error('Error saving lessons:', error);
    }
  };

  const saveQuizScore = async (score) => {
    try {
      const newScores = [...quizScores, {
        id: Date.now().toString(),
        score: score,
        total: QUIZ_QUESTIONS.length,
        date: new Date().toLocaleDateString()
      }];
      
      await AsyncStorage.setItem('quizScores', JSON.stringify(newScores));
      setQuizScores(newScores);
    } catch (error) {
      console.error('Error saving quiz score:', error);
    }
  };

  const markLessonCompleted = async (lessonId) => {
    const updatedLessons = lessons.map(lesson => 
      lesson.id === lessonId ? { ...lesson, completed: true } : lesson
    );
    
    await saveLessons(updatedLessons);
    
    // Update user progress
    const completedCount = updatedLessons.filter(l => l.completed).length;
    const progress = Math.round((completedCount / updatedLessons.length) * 100);
    
    const updatedUser = {
      ...user,
      progress: progress
    };
    
    await saveUserData(updatedUser);
  };

  const handleLogin = async (email, password) => {
    // Simple mock login
    const userData = {
      name: 'John Doe',
      email: email,
      progress: lessons.filter(l => l.completed).length / lessons.length * 100,
    };
    
    await saveUserData(userData);
  };

  const handleRegister = async (email, password) => {
    // Simple mock registration
    const userData = {
      name: 'New User',
      email: email,
      progress: 0,
    };
    
    await saveUserData(userData);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Error logging out:', error);
    }
  };

  if (!user) {
    return <AuthScreen onLogin={handleLogin} onRegister={handleRegister} />;
  }

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;

            if (route.name === 'Dashboard') {
              iconName = focused ? 'home' : 'home-outline';
            } else if (route.name === 'Lessons') {
              iconName = focused ? 'book' : 'book-outline';
            } else if (route.name === 'Quiz') {
              iconName = focused ? 'document-text' : 'document-text-outline';
            } else if (route.name === 'Profile') {
              iconName = focused ? 'person' : 'person-outline';
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: '#3b82f6',
          tabBarInactiveTintColor: 'gray',
        })}
      >
        <Tab.Screen name="Dashboard">
          {() => <DashboardScreen user={user} lessons={lessons} />}
        </Tab.Screen>
        <Tab.Screen name="Lessons">
          {() => (
            <LessonStack.Navigator>
              <LessonStack.Screen 
                name="LessonList" 
                options={{ title: 'Driving Lessons' }}
              >
                {() => <LessonListScreen lessons={lessons} />}
              </LessonStack.Screen>
              <LessonStack.Screen 
                name="LessonDetail" 
                options={{ title: 'Lesson Details' }}
              >
                {({ route }) => (
                  <LessonDetailScreen 
                    lesson={route.params.lesson} 
                    onComplete={markLessonCompleted} 
                  />
                )}
              </LessonStack.Screen>
            </LessonStack.Navigator>
          )}
        </Tab.Screen>
        <Tab.Screen name="Quiz">
          {() => (
            <QuizStack.Navigator>
              <QuizStack.Screen 
                name="QuizHome" 
                options={{ title: 'Driving Quiz' }}
              >
                {() => <QuizHomeScreen scores={quizScores} />}
              </QuizStack.Screen>
              <QuizStack.Screen 
                name="QuizScreen" 
                options={{ title: 'Quiz' }}
              >
                {() => (
                  <QuizScreen 
                    questions={QUIZ_QUESTIONS} 
                    onQuizComplete={saveQuizScore} 
                  />
                )}
              </QuizStack.Screen>
            </QuizStack.Navigator>
          )}
        </Tab.Screen>
        <Tab.Screen name="Profile">
          {() => <ProfileScreen user={user} onLogout={handleLogout} scores={quizScores} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
};

// Auth Screen Component
const AuthScreen = ({ onLogin, onRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);

  const handleSubmit = () => {
    if (isLogin) {
      onLogin(email, password);
    } else {
      onRegister(email, password);
    }
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <Image 
        source={{ uri: 'https://placehold.co/600x400/3b82f6/white?text=e-Driving' }} 
        style={styles.welcomeImage}
      />
      <Text style={styles.title}>
        {isLogin ? 'Welcome Back' : 'Create Account'}
      </Text>
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      
      {!isLogin && (
        <TextInput
          style={styles.input}
          placeholder="Confirm Password"
          secureTextEntry
        />
      )}
      
      <TouchableOpacity 
        style={[styles.button, isLogin ? styles.loginButton : styles.registerButton]}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>
          {isLogin ? 'Login' : 'Register'}
        </Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.switchAuthButton}
        onPress={() => setIsLogin(!isLogin)}
      >
        <Text style={styles.switchAuthText}>
          {isLogin ? 'Need an account? Register here' : 'Already have an account? Login here'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

// Dashboard Screen Component
const DashboardScreen = ({ user, lessons }) => {
  const completedLessons = lessons.filter(l => l.completed).length;
  const totalLessons = lessons.length;

  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView>
        <View style={styles.header}>
          <Text style={styles.greeting}>Hello, {user?.name}</Text>
        </View>
        
        <View style={styles.progressCard}>
          <Text style={styles.progressTitle}>Your Learning Progress</Text>
          <View style={styles.progressBar}>
            <View style={[styles.progressFill, { width: `${user?.progress}%` }]} />
          </View>
          <Text style={styles.progressText}>
            {completedLessons} of {totalLessons} lessons completed ({user?.progress}%)
          </Text>
        </View>
        
        <Text style={styles.sectionTitle}>Continue Learning</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {lessons.slice(0, 3).map(lesson => (
            <TouchableOpacity key={lesson.id} style={styles.lessonCard}>
              <Ionicons 
                name={lesson.completed ? "checkmark-circle" : "ellipse-outline"} 
                size={24} 
                color={lesson.completed ? "#10b981" : "#3b82f6"} 
              />
              <Text style={styles.lessonTitle}>{lesson.title}</Text>
              <Text style={styles.lessonStatus}>
                {lesson.completed ? 'Completed' : 'Not Started'}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
        
        <Text style={styles.sectionTitle}>Recent Activity</Text>
        <View style={styles.activityCard}>
          <View style={styles.activityItem}>
            <Ionicons name="time" size={20} color="#3b82f6" />
            <Text style={styles.activityText}>Last login: Today</Text>
          </View>
          <View style={styles.activityItem}>
            <Ionicons name="book" size={20} color="#10b981" />
            <Text style={styles.activityText}>
              Completed: {completedLessons} lessons
            </Text>
          </View>
          <View style={styles.activityItem}>
            <Ionicons name="trophy" size={20} color="#f59e0b" />
            <Text style={styles.activityText}>
              Current streak: 3 days
            </Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

// Lesson List Screen Component
const LessonListScreen = ({ lessons, navigation }) => {
  const renderLessonItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.lessonListItem}
      onPress={() => navigation.navigate('LessonDetail', { lesson: item })}
    >
      <View style={styles.lessonListContent}>
        <View style={styles.lessonIcon}>
          <Ionicons 
            name={item.completed ? "checkmark-circle" : "book-outline"} 
            size={24} 
            color={item.completed ? "#10b981" : "#3b82f6"} 
          />
        </View>
        <View style={styles.lessonInfo}>
          <Text style={styles.lessonListTitle}>{item.title}</Text>
          <Text style={styles.lessonListCategory}>{item.category}</Text>
          <Text style={styles.lessonListDuration}>{item.duration} min</Text>
        </View>
        <Ionicons name="chevron-forward" size={20} color="#ccc" />
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.screenContainer}>
      <FlatList
        data={lessons}
        keyExtractor={item => item.id}
        renderItem={renderLessonItem}
        ListHeaderComponent={
          <Text style={styles.sectionTitle}>Available Lessons</Text>
        }
      />
    </SafeAreaView>
  );
};

// Lesson Detail Screen Component
const LessonDetailScreen = ({ lesson, onComplete }) => {
  const handleComplete = () => {
    Alert.alert(
      "Mark as Complete",
      "Have you finished this lesson?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Yes", 
          onPress: () => {
            onComplete(lesson.id);
            Alert.alert("Success", "Lesson marked as complete!");
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView>
        <Text style={styles.lessonDetailTitle}>{lesson.title}</Text>
        <View style={styles.lessonMeta}>
          <Text style={styles.lessonMetaText}>{lesson.category}</Text>
          <Text style={styles.lessonMetaText}>{lesson.duration} minutes</Text>
          <Text style={[styles.lessonMetaText, lesson.completed ? styles.completedText : styles.incompleteText]}>
            {lesson.completed ? 'Completed' : 'Not Completed'}
          </Text>
        </View>
        
        <Image 
          source={{ uri: 'https://placehold.co/600x300/3b82f6/white?text=Lesson+Content' }} 
          style={styles.lessonImage}
        />
        
        <Text style={styles.lessonContent}>{lesson.content}</Text>
        
        {!lesson.completed && (
          <TouchableOpacity 
            style={[styles.button, styles.completeButton]}
            onPress={handleComplete}
          >
            <Text style={styles.buttonText}>Mark as Complete</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

// Quiz Home Screen Component
const QuizHomeScreen = ({ scores, navigation }) => {
  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView>
        <Text style={styles.sectionTitle}>Test Your Knowledge</Text>
        
        <View style={styles.quizCard}>
          <Ionicons name="document-text" size={48} color="#3b82f6" />
          <Text style={styles.quizCardTitle}>Driving Rules Quiz</Text>
          <Text style={styles.quizCardText}>
            Test your knowledge of driving rules and regulations with our interactive quiz.
          </Text>
          <Text style={styles.quizCardText}>
            {QUIZ_QUESTIONS.length} questions | Multiple choice
          </Text>
          
          <TouchableOpacity 
            style={[styles.button, styles.quizButton]}
            onPress={() => navigation.navigate('QuizScreen')}
          >
            <Text style={styles.buttonText}>Start Quiz</Text>
          </TouchableOpacity>
        </View>
        
        {scores.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>Previous Scores</Text>
            <View style={styles.scoreList}>
              {scores.slice(-3).reverse().map(score => (
                <View key={score.id} style={styles.scoreItem}>
                  <Text style={styles.scoreDate}>{score.date}</Text>
                  <Text style={styles.scoreValue}>
                    {score.score}/{score.total} ({Math.round((score.score/score.total)*100)}%)
                  </Text>
                </View>
              ))}
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

// Quiz Screen Component
const QuizScreen = ({ questions, onQuizComplete, navigation }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const handleAnswer = (selectedOption) => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }
    
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
      onQuizComplete(score);
    }
  };
  
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  if (showScore) {
    return (
      <SafeAreaView style={styles.screenContainer}>
        <View style={styles.quizContainer}>
          <Text style={styles.scoreText}>Quiz Completed!</Text>
          <Text style={styles.scoreText}>
            You scored {score} out of {questions.length}
          </Text>
          <Text style={styles.scorePercentage}>
            {Math.round((score/questions.length)*100)}%
          </Text>
          
          <TouchableOpacity 
            style={[styles.button, styles.quizButton]}
            onPress={resetQuiz}
          >
            <Text style={styles.buttonText}>Retry Quiz</Text>
          </TouchableOpacity>
          
          <TouchableOpacity 
            style={[styles.button, styles.backButton]}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.buttonText}>Back to Home</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screenContainer}>
      <View style={styles.quizContainer}>
        <Text style={styles.questionCount}>
          Question {currentQuestion + 1}/{questions.length}
        </Text>
        <Text style={styles.questionText}>
          {questions[currentQuestion].question}
        </Text>
        
        {questions[currentQuestion].options.map((option, index) => (
          <TouchableOpacity
            key={index}
            style={styles.optionButton}
            onPress={() => handleAnswer(index)}
          >
            <Text style={styles.optionText}>{option}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </SafeAreaView>
  );
};

// Profile Screen Component
const ProfileScreen = ({ user, onLogout, scores }) => {
  const averageScore = scores.length > 0 
    ? scores.reduce((sum, score) => sum + (score.score/score.total), 0) / scores.length * 100 
    : 0;

  return (
    <SafeAreaView style={styles.screenContainer}>
      <ScrollView>
        <View style={styles.profileHeader}>
          <Image 
            source={{ uri: 'https://placehold.co/100x100/3b82f6/white?text=JD' }} 
            style={styles.profileImage}
          />
          <Text style={styles.profileName}>{user?.name}</Text>
          <Text style={styles.profileEmail}>{user?.email}</Text>
        </View>
        
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{user?.progress}%</Text>
            <Text style={styles.statLabel}>Progress</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{scores.length}</Text>
            <Text style={styles.statLabel}>Quizzes Taken</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{Math.round(averageScore)}%</Text>
            <Text style={styles.statLabel}>Avg. Score</Text>
          </View>
        </View>
        
        <Text style={styles.sectionTitle}>Account</Text>
        <View style={styles.menuList}>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="settings" size={20} color="#3b82f6" />
            <Text style={styles.menuText}>Settings</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="help-circle" size={20} color="#3b82f6" />
            <Text style={styles.menuText}>Help & Support</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem}>
            <Ionicons name="shield-checkmark" size={20} color="#3b82f6" />
            <Text style={styles.menuText}>Privacy Policy</Text>
          </TouchableOpacity>
        </View>
        
        <TouchableOpacity 
          style={[styles.button, styles.logoutButton]}
          onPress={onLogout}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

// Styles
const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  welcomeImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
    alignSelf: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#333',
  },
  input: {
    height: 50,
    borderColor: '#ddd',
    borderWidth: 1,
    borderRadius: 8,
    marginBottom: 16,
    paddingHorizontal: 16,
    backgroundColor: 'white',
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  loginButton: {
    backgroundColor: '#3b82f6',
  },
  registerButton: {
    backgroundColor: '#10b981',
  },
  backButton: {
    backgroundColor: '#6b7280',
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    marginTop: 20,
  },
  completeButton: {
    backgroundColor: '#10b981',
    marginTop: 20,
  },
  quizButton: {
    backgroundColor: '#3b82f6',
    marginTop: 16,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  switchAuthButton: {
    padding: 16,
    alignItems: 'center',
  },
  switchAuthText: {
    color: '#3b82f6',
    fontWeight: '500',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  progressCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  progressBar: {
    height: 10,
    backgroundColor: '#e5e7eb',
    borderRadius: 5,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3b82f6',
    borderRadius: 5,
  },
  progressText: {
    textAlign: 'center',
    color: '#6b7280',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  lessonCard: {
    width: 150,
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginRight: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
    textAlign: 'center',
  },
  lessonStatus: {
    color: '#6b7280',
    fontSize: 14,
  },
  activityCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  activityText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
  },
  lessonListItem: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  lessonListContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  lessonIcon: {
    marginRight: 16,
  },
  lessonInfo: {
    flex: 1,
  },
  lessonListTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  lessonListCategory: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  lessonListDuration: {
    fontSize: 12,
    color: '#6b7280',
    marginTop: 2,
  },
  lessonDetailTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  lessonMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  lessonMetaText: {
    fontSize: 14,
    color: '#6b7280',
  },
  completedText: {
    color: '#10b981',
    fontWeight: 'bold',
  },
  incompleteText: {
    color: '#ef4444',
    fontWeight: 'bold',
  },
  lessonImage: {
    width: '100%',
    height: 200,
    borderRadius: 10,
    marginBottom: 20,
  },
  lessonContent: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    marginBottom: 20,
  },
  quizCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  quizCardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginTop: 16,
    marginBottom: 8,
  },
  quizCardText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 8,
  },
  scoreList: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  scoreItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  scoreDate: {
    fontSize: 16,
    color: '#333',
  },
  scoreValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  quizContainer: {
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  questionCount: {
    fontSize: 18,
    color: '#6b7280',
    marginBottom: 20,
    textAlign: 'center',
  },
  questionText: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
    color: '#333',
  },
  optionButton: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  optionText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
  scoreText: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 16,
    color: '#333',
  },
  scorePercentage: {
    fontSize: 48,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#3b82f6',
    marginBottom: 30,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  profileEmail: {
    fontSize: 16,
    color: '#6b7280',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#3b82f6',
  },
  statLabel: {
    fontSize: 14,
    color: '#6b7280',
    marginTop: 4,
  },
  menuList: {
    backgroundColor: 'white',
    borderRadius: 10,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  menuText: {
    fontSize: 16,
    color: '#333',
    marginLeft: 16,
  },
});

export default EDrivingApp;