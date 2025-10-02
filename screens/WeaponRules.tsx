import React, { useMemo } from "react";
import { View, StyleSheet, ScrollView } from 'react-native'
import { Appbar, Text } from "react-native-paper";
import { weaponRules } from "../data/WeaponRulesData";


const printRules = (rule: { title: string, text: string }) => {
    return (
        <View key={rule.title} style={styles.component}>
            <Text variant="titleMedium" style={styles.text}>{rule.title}</Text>
            <Text variant="bodyMedium" style={styles.text}>{rule.text}</Text>
        </View>)
}

const WeaponRules = () => {
    const rules = useMemo(() => {
        return (weaponRules.map(r => (
            printRules(r)))
        )
    }, [weaponRules])

    return (
        <ScrollView>
            {rules}
        </ScrollView>
    );
};
export default WeaponRules;

const styles = StyleSheet.create({

    component: {
        borderStyle: "dashed",
        borderWidth: 1,
        borderColor: "#f08928ff",
        margin: 5,
        padding: 10,
    },
    text: {

    }
})