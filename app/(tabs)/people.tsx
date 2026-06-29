import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function PeopleScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>People</Text>

      <Pressable style={styles.contact}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>J</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>Jane Doe</Text>
          <Text style={styles.number}>sample profession</Text>
        </View>
      </Pressable>

      <Pressable style={styles.contact}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>J</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>Jane Smith</Text>
          <Text style={styles.number}>sample profession</Text>
        </View>
      </Pressable>

      <Pressable style={styles.contact}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>C</Text>
        </View>

        <View style={styles.info}>
          <Text style={styles.name}>Jane Doe</Text>
          <Text style={styles.number}>sample profession</Text>
        </View>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },

  title: {
    fontSize: 28,
    fontWeight: 'bold',
    padding: 20,
    paddingBottom: 10,
  },

  contact: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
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
    fontSize: 20,
    fontWeight: 'bold',
  },

  info: {
    marginLeft: 15,
  },

  name: {
    fontSize: 17,
    fontWeight: '600',
  },

  number: {
    color: 'gray',
    marginTop: 3,
  },
});