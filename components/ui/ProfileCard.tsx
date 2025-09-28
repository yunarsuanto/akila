import { ProfileType } from "@/app/lib/types/ui/ProfileType";
import SettingIcon from "@/assets/icons/SettingIcon";
import { GlobalStylesValue } from "@/styles/global";
import { useRouter } from "expo-router";
import { useEffect, useState, } from "react";
import { Image, Text, TouchableOpacity, View } from "react-native";

type ProfileCardProps = {
    data: ProfileType
    children?: React.ReactNode;
};

export default function ProfileCard({ data, children }: ProfileCardProps) {
  const router = useRouter();
  const [defaultData, setDefaultData] = useState<ProfileType>({
    name: '',
    email: '',
    phone: '',
    address: '',
    regency: '',
    district: '',
    village: '',
    postalCode: 0,
    image: '',
    className: '',
    levelEducation: '',
    subjectName: '',
    school: '',
    motto: '',
    birthdate: '',
    birthPlace: '',
    password: '',
  })
  useEffect(() => {
      if(data.name !== ''){
          setDefaultData(data)
      }
  }, [data])
  return (
    <View style={{backgroundColor: '#FEFFC4', flexDirection: 'row', justifyContent: 'space-around',  alignItems: 'center', gap: 10, margin: 30, padding:15, borderRadius: 20}}>
      <View style={{width: 120, height: 120}}>
        <Image source={require("@/assets/images/user1.jpg")} style={{width: '100%', height: '100%', borderRadius: 15}} />
      </View>
      <View style={{flexDirection: 'row', justifyContent: 'space-between',  alignItems: 'flex-end', gap: 10,}}>
        <View style={{width: 100, height: 120}}>
          <View style={{flexDirection: 'column', justifyContent: 'space-around', padding: 5}}>
            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14}}>{defaultData?.name}</Text>
            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10}}>
              {defaultData?.className} {'\n'}
              {defaultData?.school}
            </Text>
            <Text style={{fontFamily: 'Poppins-Regular', fontSize: 10}}>
              <Text style={{fontFamily: 'Poppins-Bold'}}>Motto: {'\n'}</Text>
              {defaultData?.motto}
            </Text>
          </View>
        </View>
        <View style={{backgroundColor: '#EDED00', borderRadius: 50, alignItems: 'center', justifyContent: 'center', padding: 2.5}}>
          <TouchableOpacity
            style={{}}
            onPress={() => router.push('/(tabs)/profileSetting')}
          >
            <SettingIcon width={20} height={20} color={GlobalStylesValue.colorInactiveMenu} style={{}} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
    )
}