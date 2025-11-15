import { View, Text } from 'react-native'
import React, { useEffect, useState } from 'react'
import { Button, RadioButton, TextInput } from 'react-native-paper'
import RadioButtonGroup from 'react-native-paper/lib/typescript/components/RadioButton/RadioButtonGroup';
import { useSQLiteContext } from 'expo-sqlite';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Habit } from '@/types/Habit';
import { getHabitById, saveHabit, updateHabit } from '@/db/db';

const FormScreen = () => {
    const { id } = useLocalSearchParams<{ id?: string }>()

    const [value, setValue] = useState("0");
    const db = useSQLiteContext();
    const router = useRouter();
    const [form, setNewForm] = useState<Habit>({} as Habit)

    const handleSave = async () => {
        const payload: Habit = {
            ...form,
            done_today: value === "1" ? true : false,
            active: true,
        }
        if (id) {
            await updateHabit(db, payload)
        }
        else {
            await saveHabit(db, payload)
        }
        router.navigate("/home")
    }

    useEffect(() => {
        if (id != null) {
            getHabitById(db, Number(id)).then(data => {
                setNewForm(data);
                setValue(data.done_today ? "1" : "0");
            })
        }
    }, [])

    return (
        <View className='flex flex-1 justify-center items-center'>
            <View className='w-full px-10 gap-5'>
                <Text>Add your new Habit today!</Text>
                <TextInput label={"Title"}
                    onChangeText={(value) => setNewForm((prev) => ({ ...prev, title: value }))}
                    value={form.title}>
                </TextInput>

                <TextInput label={"Description"}
                    onChangeText={(value) => setNewForm((prev) => ({ ...prev, description: value }))}
                    value={form.description}>
                </TextInput>

                <RadioButton.Group value={value} onValueChange={setValue}>
                    <Text className='mt-5'>Status</Text>
                    <RadioButton.Item label='Done' value='1'></RadioButton.Item>
                    <RadioButton.Item label='Not yet' value='0'></RadioButton.Item>
                </RadioButton.Group>

                <Button onPress={handleSave} mode='contained'>Save</Button>
            </View>
        </View>
    )
}

export default FormScreen 