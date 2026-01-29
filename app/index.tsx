import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Button, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function IndexPage() {
    const [name, setName] = useState('');
    const [umur, setUmur] = useState('');
    const [kelas, setKelas] = useState('');
    const [jurusan, setJurusan] = useState('');

    async function storeData() {
        const data = {
            name, umur, kelas, jurusan
        }
        await AsyncStorage.setItem('userData', JSON.stringify({data}));
    }

    async function removeData() {
        await AsyncStorage.removeItem('userData');
        setName('');
        setUmur('');
        setKelas('');
        setJurusan('');
    }

    async function getData() {
        const value = await AsyncStorage.getItem('userData');
        if (value !== null) {
            const data = JSON.parse(value);
            
            setName(data.data.name);
            setUmur(data.data.umur);
            setKelas(data.data.kelas);
            setJurusan(data.data.jurusan);
        }
    }

    useEffect(() => {
        getData();
    }, []);
    return (
        <SafeAreaView>  
            <Text>Nama: {name} </Text>
            <Text>Umur: {umur} </Text>
            <Text>Kelas: {kelas} </Text>
            <Text>Jurusan: {jurusan} </Text>
            <TextInput placeholder="Masukkan nama" onChangeText={setName} />
            <TextInput placeholder="Masukan umur" onChangeText={setUmur} />
            <TextInput placeholder="Masukan kelas" onChangeText={setKelas} />
            <TextInput placeholder="Masukan jurusan" onChangeText={setJurusan} />

            <Button title="Simpan" onPress={storeData} />
            <Button title="Hapus" onPress={removeData} />
            <Button title="Ambil" onPress={getData} />
        </SafeAreaView>
    )
}