import AddressIcon from "@/assets/icons/AddressIcon";
import CalendarIcon from "@/assets/icons/CalendarIcon";
import CityIcon from "@/assets/icons/CityIcon";
import ClassLessonIcon from "@/assets/icons/ClassLessonIcon";
import ClassroomIcon from "@/assets/icons/ClassroomIcon";
import DistrictIcon from "@/assets/icons/DistrictIcon";
import MailIcon from "@/assets/icons/MailIcon";
import PasswordIcon from "@/assets/icons/PasswordIcon";
import PhoneChatIcon from "@/assets/icons/PhoneChatIcon";
import PostalCodeIcon from "@/assets/icons/PostalCodeIcon";
import ProfileIcon from "@/assets/icons/ProfileIcon";
import UploadIcon from "@/assets/icons/UploadIcon";
import VillageIcon from "@/assets/icons/VillageIcon";
import { GlobalStylesValue } from "@/styles/global";
import { TextInput, View } from 'react-native';

type TextInputComponentProps = {
  text: string;
  type: string;
  icon: string;
  close: Function
  children?: React.ReactNode;
};

export default function TextInputComponent({ text = 'text', type = 'text', icon = 'profile-icon', close, children }: TextInputComponentProps) {
  return (
    type === 'text' ? (
      <View style={{paddingHorizontal: 20, marginHorizontal: 30, height: 40, borderRadius: 50, borderWidth: 1, borderColor: '#D9D9D9', flexDirection: 'row', alignItems: 'center', marginBottom: 12}}>
        {icon == 'profile-icon' && (
          <ProfileIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'city-icon' && (
          <CityIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'calendar-icon' && (
          <CalendarIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'classroom-icon' && (
          <ClassroomIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'classlesson-icon' && (
          <ClassLessonIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'mail-icon' && (
          <MailIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'phonechat-icon' && (
          <PhoneChatIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'disctrict-icon' && (
          <DistrictIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'address-icon' && (
          <AddressIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'village-icon' && (
          <VillageIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'postalcode-icon' && (
          <PostalCodeIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'password-icon' && (
          <PasswordIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        {icon == 'upload' && (
          <UploadIcon width={24} height={24} color={GlobalStylesValue.colorInactiveMenu} />
        )}
        <View>
          <TextInput 
              style={{fontFamily: 'Poppins-Regular', fontSize: 14, color: GlobalStylesValue.colorInactiveMenu, paddingVertical: 0, minWidth: 200, maxWidth: 240}}
              placeholder={text}
              onChangeText={(e) => {
                close(e)
              }}
          />
        </View>
      </View>
    ) : (
      type === 'textarea' && (
        <View style={{paddingVertical: 10, paddingHorizontal: 20, marginHorizontal: 30, height: 100, borderRadius: 20, borderWidth: 1, borderColor: '#D9D9D9', marginBottom: 12}}>
            <TextInput 
              style={{fontFamily: 'Poppins-Regular', fontSize: 14, color: GlobalStylesValue.colorInactiveMenu, paddingVertical: 0, minWidth: 200, maxWidth: 240}}
              placeholder={text}
              onChangeText={(e) => {
                close(e)
              }}
            />
        </View>
      )
    )
  )
}