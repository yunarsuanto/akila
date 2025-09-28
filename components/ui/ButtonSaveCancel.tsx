import { Text, TouchableOpacity, View } from "react-native";

type ButtonSaveCancelProps = {
  children?: React.ReactNode;
};

export default function ButtonSaveCancel({ children }: ButtonSaveCancelProps) {
    return (
        <View style={{marginHorizontal: 30, height: 40, flexDirection: 'row', alignItems: 'center', marginBottom: 12, justifyContent: 'space-between', gap: 10}}>
            <View style={{backgroundColor: '#D991E7', width: '50%', borderRadius: 50}}>
            <TouchableOpacity
                style={{alignItems: 'center'}}
                onPress={() => {
                console.log('wadaw')
                }}
            >
                <Text style={{fontFamily: 'Poppins-Bold', fontSize: 10, color: 'white', marginVertical: 5}}>Batal</Text>
            </TouchableOpacity>
            </View>
            <View style={{backgroundColor: '#ADE288', width: '50%', borderRadius: 50}}>
            <TouchableOpacity
                style={{alignItems: 'center'}}
                onPress={() => {
                console.log('wadaw')
                }}
            >
                <Text style={{fontFamily: 'Poppins-Bold', fontSize: 10, color: 'white', marginVertical: 5}}>Simpan</Text>
            </TouchableOpacity>
            </View>
        </View>
    )
}