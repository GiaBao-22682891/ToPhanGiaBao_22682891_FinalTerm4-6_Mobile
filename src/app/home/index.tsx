import { View, Text, FlatList } from 'react-native'
import React, { useCallback, useState } from 'react'
import { useSQLiteContext } from 'expo-sqlite'
import { useFocusEffect, useRouter } from 'expo-router';
import { Habit } from '@/types/Habit';
import { deleteHabit, getAllHabits, setHabitDone } from '@/db/db';
import HabitCard from './components/HabitCard';
import { FAB } from 'react-native-paper';

const HomeScreen = () => {
    const db = useSQLiteContext();
    const router = useRouter();
    const [habits, setHabits] = useState<Habit[]>([]);

    const handleFetchdb = () => {
        getAllHabits(db, 1).then((data) => setHabits(data))
    }

    const handleDelete = (id: number) => {
        deleteHabit(db, id).then(() => handleFetchdb())
    }

    const handleToggleDone = (id: number) => {
        setHabitDone(db, id).then(() => handleFetchdb())
    }

    useFocusEffect(
        useCallback(() => {
            handleFetchdb();
        }, [])
    )

    return (
        <View className='flex-1 bg-gray-50'>
            {habits.length === 0 ? (
                <View className='flex-1 justify-center items-center px-5'>
                    <Text className='text-gray-400 text-lg text-center'>
                        Chưa có thói quen nào, hãy thêm một thói quen mới!
                    </Text>
                </View>
            ) : (
                <FlatList
                    data={habits}
                    keyExtractor={(item) => item.id.toString()}
                    contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
                    ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                    renderItem={({ item }) => (
                        <HabitCard
                            data={item}
                            onDelete={handleDelete}
                            onToggleDone={handleToggleDone}
                        />
                    )}
                />
            )}

            <FAB
                className='absolute bottom-5 right-5 bg-green-500 shadow-lg rounded-full'
                icon="plus"
                color="white"
                onPress={() => router.navigate("/form")}
            />
        </View>
    )
}

export default HomeScreen
