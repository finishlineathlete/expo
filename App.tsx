import { useEffect, useState } from 'react';
import { Text, View } from 'react-native';
import { supabase } from './supabaseClient';

export default function App() {
  const [profiles, setProfiles] = useState<any[]>([]);

  useEffect(() => {
    const fetchProfiles = async () => {
      const { data, error } = await supabase.from('profiles').select('*');

      // DEBUG LOGS
      console.log('Supabase error:', error);
      console.log('Supabase data:', data);

      if (!error) setProfiles(data || []);
    };

    fetchProfiles();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      {profiles.map((p, i) => (
        <Text key={i}>{p.display_name || 'No Name'}</Text>
      ))}
    </View>
  );
}
