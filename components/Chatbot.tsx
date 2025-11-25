import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Modal,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useTheme } from '../hooks/useTheme';
import { useAppSelector } from '../store/hooks';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

export default function Chatbot() {
  const { colors } = useTheme();
  const { events } = useAppSelector((state) => state.events);
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Welcome to University Events!',
      isBot: true,
      timestamp: new Date(),
    },
    {
      id: '2',
      text: 'You are chatting with the super smart virtual assistant.',
      isBot: true,
      timestamp: new Date(),
    },
    {
      id: '3',
      text: 'How can I help you today?',
      isBot: true,
      timestamp: new Date(),
    },
  ]);
  const [inputText, setInputText] = useState('');

  const handleSend = () => {
    if (!inputText.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      isBot: false,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    // Simulate bot response
    setTimeout(() => {
      const botResponse = getBotResponse(inputText);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const getBotResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();

    // Upcoming events
    if (input.includes('upcoming') || input.includes('next') || input.includes('future')) {
      const upcomingEvents = events.filter(e => e.status === 'upcoming').slice(0, 3);
      if (upcomingEvents.length > 0) {
        const eventList = upcomingEvents.map(e => `• ${e.title} - ${new Date(e.date).toLocaleDateString()}`).join('\n');
        return `Here are some upcoming events:\n\n${eventList}\n\nTap on any event in the Home tab to register!`;
      }
      return 'Check the Home tab to see all upcoming events!';
    }

    // List all events
    if (input.includes('what are') && input.includes('event')) {
      if (events.length > 0) {
        const eventList = events.slice(0, 5).map(e => `• ${e.title}`).join('\n');
        return `We have ${events.length} events available:\n\n${eventList}\n${events.length > 5 ? '\n...and more! Check the Home tab to see all events.' : ''}`;
      }
      return 'Check the Home tab to see all available events!';
    }

    // List events by category
    if (input.includes('academic') || input.includes('career') || input.includes('cultural') || 
        input.includes('sports') || input.includes('technology') || input.includes('research')) {
      let category = '';
      if (input.includes('academic')) category = 'Academic';
      else if (input.includes('career')) category = 'Career';
      else if (input.includes('cultural')) category = 'Cultural';
      else if (input.includes('sports')) category = 'Sports';
      else if (input.includes('technology')) category = 'Technology';
      else if (input.includes('research')) category = 'Research';

      const categoryEvents = events.filter(e => e.category === category);
      if (categoryEvents.length > 0) {
        const eventList = categoryEvents.slice(0, 3).map(e => `• ${e.title}`).join('\n');
        return `${category} events:\n\n${eventList}\n\nYou can find more in the Home tab!`;
      }
      return `No ${category.toLowerCase()} events found at the moment. Check the Home tab for all available events!`;
    }

    // Today's events
    if (input.includes('today')) {
      const today = new Date().toDateString();
      const todayEvents = events.filter(e => new Date(e.date).toDateString() === today);
      if (todayEvents.length > 0) {
        const eventList = todayEvents.map(e => `• ${e.title} at ${e.location}`).join('\n');
        return `Events happening today:\n\n${eventList}`;
      }
      return 'No events scheduled for today. Check the Home tab for upcoming events!';
    }

    // This week events
    if (input.includes('this week') || input.includes('week')) {
      const oneWeek = new Date();
      oneWeek.setDate(oneWeek.getDate() + 7);
      const weekEvents = events.filter(e => new Date(e.date) <= oneWeek).slice(0, 3);
      if (weekEvents.length > 0) {
        const eventList = weekEvents.map(e => `• ${e.title} - ${new Date(e.date).toLocaleDateString()}`).join('\n');
        return `Events this week:\n\n${eventList}`;
      }
      return 'No events scheduled for this week. Check the Home tab for future events!';
    }

    // Event count
    if (input.includes('how many')) {
      return `We currently have ${events.length} events available! You can browse all of them on the Home tab.`;
    }

    // Registration help
    if (input.includes('register') || input.includes('registration') || input.includes('sign up')) {
      return 'To register for an event:\n\n1. Go to the Home tab\n2. Tap on any event card\n3. Click "Register for Event" button\n4. The button will turn orange when registered\n\nView your registered events in the "My Events" tab!';
    }

    // Favorites help
    if (input.includes('favorite') || input.includes('favourites') || input.includes('save')) {
      return 'To save events as favorites:\n\n1. Tap the heart icon ❤️ on any event card\n2. The heart fills when favorited\n3. Access your favorites from the Favorites tab\n\nThis helps you quickly find events you\'re interested in!';
    }

    // Profile help
    if (input.includes('profile') || input.includes('account') || input.includes('picture')) {
      return 'To update your profile:\n\n1. Go to Explore tab\n2. Tap "Profile"\n3. Update your name, email, or profile picture\n4. Click "Save Changes"\n\nYour profile picture will appear throughout the app!';
    }

    // Help/support
    if (input.includes('help') || input.includes('support')) {
      return 'I can help you with:\n\n• Finding events (upcoming, by category, etc.)\n• Event registration\n• Managing favorites\n• Profile settings\n• General app navigation\n\nJust ask me anything!';
    }

    // Greetings
    if (input.includes('hello') || input.includes('hi') || input.includes('hey')) {
      return 'Hello! 👋 How can I assist you today? You can ask me about events, registration, favorites, or your profile.';
    }

    // Thank you
    if (input.includes('thank')) {
      return 'You\'re welcome! Let me know if you need anything else! 😊';
    }

    // Location/where
    if (input.includes('where') && input.includes('event')) {
      const eventNames = events.slice(0, 3).map(e => `• ${e.title} - ${e.location}`).join('\n');
      return `Event locations:\n\n${eventNames}\n\nTap on any event to see full details and location!`;
    }

    // Default response
    return 'I can help you with:\n\n• Finding specific events (upcoming, by category, today, this week)\n• How to register for events\n• Managing your favorites\n• Profile settings\n\nTry asking: "What are the upcoming events?" or "Show me sports events"';
  };

  const styles = createStyles(colors);

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <TouchableOpacity
          style={[styles.floatingButton, { backgroundColor: '#FF8C00' }]}
          onPress={() => setIsOpen(true)}
          activeOpacity={0.8}
        >
          <Feather name="message-circle" size={28} color="#fff" />
        </TouchableOpacity>
      )}

      {/* Chat Modal */}
      <Modal
        visible={isOpen}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setIsOpen(false)}
      >
        <View style={styles.modalContainer}>
          <View style={[styles.chatContainer, { backgroundColor: colors.background }]}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: '#FF8C00' }]}>
              <View style={styles.headerLeft}>
                <View style={styles.avatarContainer}>
                  <Feather name="cpu" size={24} color="#fff" />
                </View>
                <View>
                  <Text style={styles.headerTitle}>University Assistant</Text>
                  <Text style={styles.headerSubtitle}>Online</Text>
                </View>
              </View>
              <TouchableOpacity onPress={() => setIsOpen(false)} style={styles.closeButton}>
                <Feather name="x" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Messages */}
            <ScrollView
              style={styles.messagesContainer}
              contentContainerStyle={styles.messagesContent}
            >
              {messages.map((message) => (
                <View
                  key={message.id}
                  style={[
                    styles.messageRow,
                    message.isBot ? styles.botMessageRow : styles.userMessageRow,
                  ]}
                >
                  {message.isBot && (
                    <View style={[styles.messageAvatar, { backgroundColor: '#FF8C00' }]}>
                      <Feather name="cpu" size={16} color="#fff" />
                    </View>
                  )}
                  <View
                    style={[
                      styles.messageBubble,
                      message.isBot
                        ? { backgroundColor: colors.card }
                        : { backgroundColor: colors.primary },
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        { color: message.isBot ? colors.text : '#fff' },
                      ]}
                    >
                      {message.text}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Input */}
            <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
            >
              <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
                <TextInput
                  style={[styles.input, { color: colors.text }]}
                  placeholder="Type your message here..."
                  placeholderTextColor={colors.textSecondary}
                  value={inputText}
                  onChangeText={setInputText}
                  onSubmitEditing={handleSend}
                  multiline
                />
                <TouchableOpacity
                  style={[styles.sendButton, { backgroundColor: '#FF8C00' }]}
                  onPress={handleSend}
                  disabled={!inputText.trim()}
                >
                  <Feather name="send" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            </KeyboardAvoidingView>
          </View>
        </View>
      </Modal>
    </>
  );
}

const createStyles = (colors: any) =>
  StyleSheet.create({
    floatingButton: {
      position: 'absolute',
      bottom: 20,
      right: 20,
      width: 60,
      height: 60,
      borderRadius: 30,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 8,
      zIndex: 1000,
    },
    modalContainer: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'flex-end',
    },
    chatContainer: {
      height: '80%',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      overflow: 'hidden',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      paddingTop: 20,
    },
    headerLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 12,
    },
    avatarContainer: {
      width: 40,
      height: 40,
      borderRadius: 20,
      backgroundColor: 'rgba(255, 255, 255, 0.2)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: '#fff',
    },
    headerSubtitle: {
      fontSize: 12,
      color: 'rgba(255, 255, 255, 0.8)',
    },
    closeButton: {
      padding: 4,
    },
    messagesContainer: {
      flex: 1,
    },
    messagesContent: {
      padding: 16,
      paddingBottom: 8,
    },
    messageRow: {
      flexDirection: 'row',
      marginBottom: 16,
      gap: 8,
    },
    botMessageRow: {
      justifyContent: 'flex-start',
    },
    userMessageRow: {
      justifyContent: 'flex-end',
    },
    messageAvatar: {
      width: 32,
      height: 32,
      borderRadius: 16,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 4,
    },
    messageBubble: {
      maxWidth: '75%',
      padding: 12,
      borderRadius: 16,
    },
    messageText: {
      fontSize: 14,
      lineHeight: 20,
    },
    inputContainer: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      padding: 12,
      gap: 8,
      borderTopWidth: 1,
    },
    input: {
      flex: 1,
      maxHeight: 100,
      fontSize: 14,
      paddingVertical: 8,
      paddingHorizontal: 12,
    },
    sendButton: {
      width: 40,
      height: 40,
      borderRadius: 20,
      justifyContent: 'center',
      alignItems: 'center',
    },
  });
