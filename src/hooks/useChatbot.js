import { useState } from 'react';

export const useChatbot = (initialMessages = []) => {
  const [messages, setMessages] = useState(initialMessages);
  const [isOpen, setIsOpen] = useState(false);
  const [userInput, setUserInput] = useState('');

  const sendMessage = (text) => {
    if (!text.trim()) return;
    
    setMessages(prev => [...prev, { sender: 'user', text }]);
    setUserInput('');
    
    // Simulate bot response
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      setMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 500);
  };

  const generateBotResponse = (input) => {
    const lowerInput = input.toLowerCase();
    
    if (lowerInput.includes('simulate')) {
      return 'The "Run Simulation" service lets you execute model runs.';
    }
    if (lowerInput.includes('loss')) {
      return 'The "Loss Runs" service is currently in progress.';
    }
    if (lowerInput.includes('contact')) {
      return 'You can reach the data team using the "Contact Data Team" button.';
    }
    if (lowerInput.includes('about')) {
      return 'This portal helps you run simulations and explore risk data.';
    }
    
    return "Sorry, I'm still learning.";
  };

  const resetChat = () => {
    setMessages(initialMessages);
    setIsOpen(false);
    setUserInput('');
  };

  return {
    messages,
    isOpen,
    userInput,
    setUserInput,
    sendMessage,
    resetChat,
    openChat: () => setIsOpen(true),
    closeChat: () => setIsOpen(false),
    toggleChat: () => setIsOpen(!isOpen)
  };
};
