import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { ScrollView, Text, View } from "react-native";
import {
  Appbar,
  Button,
  Dialog,
  List,
  Portal,
  Surface,
  TextInput,
} from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";

type Student = {
  id: string;
  name: string;
  className: string;
  major: string;
};

export default function StudentPage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [name, setName] = useState("");
  const [className, setClassName] = useState("");
  const [major, setMajor] = useState("");

  const [visible, setVisible] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);

  async function saveData(data: Student[]) {
    await AsyncStorage.setItem("students", JSON.stringify(data));
  }

  async function loadData() {
    const stored = await AsyncStorage.getItem("students");
    if (stored) setStudents(JSON.parse(stored));
  }

  useEffect(() => {
    loadData();
  }, []);

  async function addStudent() {
    if (!name || !className || !major) return;

    const newStudent: Student = {
      id: Math.random().toString(),
      name,
      className,
      major,
    };

    const updated = [...students, newStudent];
    setStudents(updated);
    saveData(updated);

    setName("");
    setClassName("");
    setMajor("");
  }

  async function deleteStudent(id: string) {
    const updated = students.filter(s => s.id !== id);
    setStudents(updated);
    saveData(updated);
  }

  function openEdit(student: Student) {
    setEditId(student.id);
    setName(student.name);
    setClassName(student.className);
    setMajor(student.major);
    setVisible(true);
  }

  async function saveEdit() {
    if (!editId) return;

    const updated = students.map(s =>
      s.id === editId
        ? { ...s, name, className, major }
        : s
    );

    setStudents(updated);
    saveData(updated);

    setEditId(null);
    setVisible(false);
    setName("");
    setClassName("");
    setMajor("");
  }

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Appbar.Header>
        <Appbar.Content title="Pendataan Siswa" />
      </Appbar.Header>

      <View style={{ padding: 16, gap: 16, flex: 1 }}>

        {/* Form tambah siswa */}
        <Surface style={{ padding: 16, gap: 10 }}>
          <TextInput label="Nama Siswa" value={name} onChangeText={setName} mode="outlined" />
          <TextInput label="Kelas" value={className} onChangeText={setClassName} mode="outlined" />
          <TextInput label="Jurusan" value={major} onChangeText={setMajor} mode="outlined" />

          <Button mode="contained" onPress={addStudent}>
            Tambah Siswa
          </Button>
        </Surface>

        {/* List siswa */}
        <ScrollView>
          {students.map(student => (
            <Surface key={student.id} style={{ marginBottom: 10, padding: 10 }}>
              <List.Item
                title={student.name}
                description={`Kelas: ${student.className} | Jurusan: ${student.major}`}
                right={() => (
                  <View style={{ flexDirection: "row" }}>
                    <Button compact onPress={() => openEdit(student)}>
                      Edit
                    </Button>
                    <Button compact onPress={() => deleteStudent(student.id)}>
                      Delete
                    </Button>
                  </View>
                )}
              />
            </Surface>
          ))}
        </ScrollView>
      </View>

      {/* Dialog Edit */}
      <Portal>
        <Dialog visible={visible} onDismiss={() => setVisible(false)}>
          <Dialog.Title>Edit Siswa</Dialog.Title>
          <Dialog.Content>
            <TextInput label="Nama" value={name} onChangeText={setName} mode="outlined" />
            <TextInput label="Kelas" value={className} onChangeText={setClassName} mode="outlined" />
            <TextInput label="Jurusan" value={major} onChangeText={setMajor} mode="outlined" />
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setVisible(false)}>Cancel</Button>
            <Button onPress={saveEdit}>Save</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>

    </SafeAreaView>
  );
}
