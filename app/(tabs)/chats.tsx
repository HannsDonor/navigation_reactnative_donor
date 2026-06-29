import React, { useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function ChatsScreen() {
  const router = useRouter();

  const [search, setSearch] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const chats = [
    {
      id: 1,
      avatar: 'S',
      name: 'Sm4rt',
      message: 'Nanalo ka ng 3000 PHP click mo na link na to',
      online: true,
    },
    {
      id: 2,
      avatar: 'M',
      name: 'Millie Revillame',
      message: 'Nanalo ka ng Jacket! click mo lang ang link',
      online: true,
    },

    {
      id: 3,
      avatar: 'S',
      name: 'ShoppeePay',
      message: 'Hoy!',
      online: true,
    },
  ];

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchBar}>
        <Ionicons
          name="search"
          size={20}
          color="gray"
          style={{ marginHorizontal: 10 }}
        />

        <TextInput
          placeholder="Search..."
          value={search}
          onChangeText={setSearch}
          onSubmitEditing={() => setSearchQuery(search)}
          returnKeyType="search"
          style={styles.input}
        />
      </View>

      {filteredChats.map(chat => (
        <Pressable
          key={chat.id}
          style={styles.chatItem}
          onPress={() => router.push('/chat')}
        >
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{chat.avatar}</Text>
            </View>

            {chat.online && <View style={styles.onlineIndicator} />}
          </View>

          <View style={styles.info}>
            <Text style={styles.name}>{chat.name}</Text>
            <Text style={styles.message}>{chat.message}</Text>
          </View>
        </Pressable>
      ))}

      {filteredChats.length === 0 && (
        <Text style={styles.noResults}>No chats found.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 15,
  },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
    marginBottom: 15,
    backgroundColor: '#F1F1F1',
    borderRadius: 25,
    height: 45,
  },

  input: {
    flex: 1,
    fontSize: 16,
  },

  chatItem: {
    flexDirection: 'row',
    padding: 15,
    borderBottomWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },

  avatarContainer: {
    position: 'relative',
  },

  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4F46E5',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 20,
  },

  onlineIndicator: {
    position: 'absolute',
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#22C55E',
    borderWidth: 2,
    borderColor: '#fff',
    bottom: 0,
    right: 0,
  },

  info: {
    marginLeft: 15,
    flex: 1,
  },

  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },

  message: {
    color: 'gray',
    marginTop: 2,
  },

  noResults: {
    textAlign: 'center',
    marginTop: 30,
    color: 'gray',
    fontSize: 16,
  },
});