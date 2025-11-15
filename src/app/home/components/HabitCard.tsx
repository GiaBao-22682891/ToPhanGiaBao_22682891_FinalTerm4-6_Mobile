import { View, Text } from 'react-native'
import React, { useState } from 'react'
import { Button, Card } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { Habit } from '@/types/Habit';
import { updateHabit } from '@/db/db';
import { useSQLiteContext } from 'expo-sqlite';

type Props = {
    data: Habit;
    onDelete: (id: number) => void;
    onToggleDone: (id: number) => void;
}

const HabitCard = ({ data, onDelete, onToggleDone }: Props) => {
    const router = useRouter();

    return (
        <View className='mb-3'>
            <Card>
                <Card.Title title={data.title}></Card.Title>
                <Card.Content>
                    <Text>Description: {data.description}</Text>
                    <Text>Done today? {data.done_today ? "Yes" : "No"}</Text>
                </Card.Content>
                <Card.Actions>
                    <Button mode='contained' onPress={() => onToggleDone(data.id)}>Done</Button>
                    <Button mode='contained' onPress={() => router.push({pathname: "/form", params: {id: data.id}})}>Edit</Button>
                    <Button mode='contained' onPress={() => onDelete(data.id)} >Delete</Button>

                </Card.Actions>
            </Card>
        </View>
    )
}

export default HabitCard