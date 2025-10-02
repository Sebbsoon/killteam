import { View, StyleSheet } from "react-native";
import { Unit } from "../types/Unit";
import { DataTable, Text } from "react-native-paper";
import { Weapon } from "../types/Weapon";
import { memo } from "react";

const { Header, Title, Row, Cell } = DataTable;
type UnitTableProps = {
    unit: Unit;
};

const printWeapons = (weapons: Weapon[], unit: Unit) => {
    return (
        <DataTable >
            <Header >
                <Title style={{ flex: 3 }} textStyle={{ fontSize: 12 }}>Name</Title>
                <Title textStyle={{ fontSize: 12 }}>Atk</Title>
                <Title textStyle={{ fontSize: 12 }}>Hit</Title>
                <Title textStyle={{ fontSize: 12 }}>Dmg</Title>
                <Title style={{ flex: 4 }} textStyle={{ fontSize: 12 }}>WR</Title>
            </Header>
            {
                weapons.map((w, index) => (
                    <Row key={`${unit.title}-weapon-${index}`}>
                        <Cell style={{ flex: 3, flexShrink: 1, paddingRight: 5 }} >
                            <Text style={{ fontSize: 11 }} numberOfLines={undefined}>{w.name}</Text>
                        </Cell>
                        <Cell textStyle={{ fontSize: 11 }}>{w.atk}</Cell>
                        <Cell textStyle={{ fontSize: 11 }}>{`${w.hit}+`}</Cell>
                        <Cell textStyle={{ fontSize: 11 }}>{`${w.dmg[0]}/${w.dmg[1]}`}</Cell>
                        <Cell style={{ flex: 4 }} >
                            <Text style={{ fontSize: 11 }} numberOfLines={undefined}>{w.wr.map(wr => wr).join(" | ")}</Text>
                        </Cell>
                    </Row>
                ))
            }
        </DataTable >)
}
const printAbilities = (abilities: string[] | undefined, unit: Unit) => {
    return (
        abilities?.map((a, index) => (
            <Cell
                key={`${unit.title}-ability-${index}`}
                style={{
                    borderStyle: 'solid',
                    borderWidth: 1,
                    borderColor: "#a0a0a0ff",
                    margin: 2,
                    padding: 5
                }}>
                <Text style={{ fontSize: 12 }}>{a}</Text>
            </Cell>
        ))
    )
}
const UnitTable = ({ unit }: UnitTableProps) => {
    return (
        <View key={unit.title} style={styles.table}>
            <DataTable >
                <Header >
                    <Title textStyle={{ fontSize: 12, fontWeight: "bold" }} style={{ flex: 4.5 }} >  </Title>
                    <Title textStyle={{ fontSize: 11 }}>APL</Title>
                    <Title textStyle={{ fontSize: 11 }}>Move</Title>
                    <Title textStyle={{ fontSize: 11 }}>Save</Title>
                    <Title textStyle={{ fontSize: 11 }}>Wounds</Title>
                </Header>
                <Row>
                    <Cell textStyle={{ fontSize: 12, fontWeight: "bold" }} style={{ flex: 4.5 }}>{unit.title}</Cell>
                    <Cell textStyle={{ fontSize: 11 }}>{unit.apl ?? '-'}</Cell>
                    <Cell textStyle={{ fontSize: 11 }}> {unit.move ? `${unit.move}"` : '-'}</Cell>
                    <Cell textStyle={{ fontSize: 11 }}>{`${unit.save}+`}</Cell>
                    <Cell textStyle={{ fontSize: 11 }}>{unit.wounds}</Cell>
                </Row>
            </DataTable>
            {printWeapons(unit.weapons, unit)}
            {printAbilities(unit.abilities, unit)}
        </View>
    );
};
export default UnitTable;

const styles = StyleSheet.create({
    table: {
        borderStyle: 'solid',
        borderWidth: 1,
        margin: 10
    },
})