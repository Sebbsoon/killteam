import { ScrollView, View } from 'react-native';
import { Unit } from '../types/Unit';
import UnitTable from '../components/UnitTable';
import { dgNPOs, sistersNPOs } from '../data/UnitData';
import { useMemo, useState } from 'react';
import { Button, } from 'react-native-paper';

const JointOps = () => {
    const [sistersChecked, setSistersChecked] = useState(true)
    const [dgChecked, setDgChecked] = useState(true)

    const renderedSisters = useMemo(
        () => sistersNPOs.map(u => <UnitTable key={u.id} unit={u} />),
        [sistersNPOs]
    );
    const renderDG = useMemo(
        () => dgNPOs.map(u => <UnitTable key={u.id} unit={u} />),
        [sistersNPOs]
    );
    return (
        <>
            <View style={{ flexDirection: 'row' }}>
                <Button labelStyle={{ fontSize: 15 }} onPress={() => setSistersChecked(!sistersChecked)} style={{ flex: 1 }} mode={sistersChecked ? 'contained-tonal' : 'elevated'}>
                    Sisters
                </Button>
                <Button labelStyle={{ fontSize: 15 }} onPress={() => { setDgChecked(!dgChecked) }} style={{ flex: 1 }} mode={dgChecked ? 'contained-tonal' : 'elevated'}>
                    Plague Marines
                </Button>
            </View>
            <ScrollView>
                <View style={{ display: sistersChecked ? 'flex' : 'none' }}>
                    {renderedSisters}
                </View>
                <View style={{ display: dgChecked ? 'flex' : 'none' }}>
                    {renderDG}
                </View>
            </ScrollView>
        </>)
}

export default JointOps
