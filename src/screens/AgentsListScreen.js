// Livo — Agents list (2026-12-03, user request): the 🤝 Agent
// pill on the Wallet opens this page — every approved coin agent
// from list_public_agents() (same source as the Wallet agent
// rows), name + Livo ID + rate. Tapping an agent opens its
// detail (AgentDetail screen). Real data only, honest empty state.
import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../config';
import { listPublicAgents } from '../supabase/agent';

export default function AgentsListScreen({ navigation }) {
  // null = still loading, [] = none or load failed
  // (agentsFailed tells those two apart).
  const [agents, setAgents] = useState(null);
  const [agentsFailed, setAgentsFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    listPublicAgents().then((rows) => {
      if (!alive) return;
      if (rows === null) {
        setAgents([]);
        setAgentsFailed(true);
      } else {
        setAgents(rows);
        setAgentsFailed(false);
      }
    });
    return () => { alive = false; };
  }, []);

  const goBack = () => {
    if (navigation && navigation.goBack) navigation.goBack();
  };

  return (
    <View style={styles.bg}>
      <ScrollView contentContainerStyle={styles.wrap}>
        <View style={styles.header}>
          <TouchableOpacity onPress={goBack}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Coin Agents</Text>
          <View style={styles.headerSpacer} />
        </View>
        <Text style={styles.sub}>Buy coins from an approved agent.</Text>

        {agents === null ? (
          <Text style={styles.empty}>Loading agents…</Text>
        ) : agentsFailed ? (
          <Text style={styles.empty}>Could not load coin agents — check your connection and try again.</Text>
        ) : agents.length === 0 ? (
          <Text style={styles.empty}>No coin agents available yet.</Text>
        ) : (
          agents.map((a) => (
            <TouchableOpacity
              key={a.agentId || a.name}
              style={styles.agentRow}
              onPress={() => navigation.navigate('AgentDetail', { agent: a })}
            >
              <View style={styles.agentInfo}>
                <Text style={styles.agentName}>{a.name}</Text>
                <Text style={styles.agentMeta}>@{a.agentId}</Text>
                {Number(a.rate) > 0 ? (
                  <Text style={styles.agentRate}>{Number(a.rate).toLocaleString()} coins per $1</Text>
                ) : null}
              </View>
              <Text style={styles.agentChev}>›</Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  agentChev: { color: THEME.dim, fontSize: 26, fontWeight: 'bold' },
  agentInfo: { flex: 1 },
  agentMeta: { color: THEME.dim, fontSize: 13, marginTop: 2 },
  agentName: { color: THEME.text, fontSize: 16, fontWeight: 'bold' },
  agentRate: { color: THEME.text, fontSize: 14, fontWeight: 'bold', marginTop: 4 },
  agentRow: { alignItems: 'center', backgroundColor: THEME.panel2, borderRadius: 12, flexDirection: 'row', justifyContent: 'space-between', marginTop: 8, padding: 12 },
  back: { color: THEME.text, fontSize: 28, fontWeight: 'bold' },
  bg: { backgroundColor: THEME.page, flex: 1 },
  empty: { color: THEME.text, fontSize: 14, marginTop: 20, textAlign: 'center' },
  header: { alignItems: 'center', flexDirection: 'row' },
  headerSpacer: { flex: 1 },
  sub: { color: THEME.dim, fontSize: 13, marginTop: 8 },
  title: { color: THEME.text, fontSize: 20, fontWeight: 'bold', marginLeft: 12 },
  wrap: { padding: 16, paddingBottom: 32, paddingTop: 48 },
});
