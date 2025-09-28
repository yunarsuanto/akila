import ArrowRightIcon from "@/assets/icons/ArrowRightIcon";
import { GlobalStylesValue } from "@/styles/global";
import { Route, useRouter } from "expo-router";
import { Text, TouchableOpacity, View } from "react-native";

type ProfileContentListProps = {
    title: string
    description: string
    link: Route
    children?: React.ReactNode;
};

export default function ProfileContentList({ title, description, link, children }: ProfileContentListProps) {
  const router = useRouter();
  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
      <Text style={{fontFamily: 'Poppins-Regular', fontSize: 16, marginBottom: 3, color: GlobalStylesValue.colorInactiveMenu}}>
        {title}
      </Text>
      <View style={{flexDirection: 'row', justifyContent: 'space-between', gap: 5}}>
        <TouchableOpacity
          style={{}}
          onPress={() => {
            router.push(link)
          }}
        >
          <Text style={{fontFamily: 'Poppins-Regular', fontSize: 14, marginBottom: 3, color: '#799EFF'}}>
          {description}
        </Text>
        </TouchableOpacity>
        <ArrowRightIcon width={20} height={20} color='#799EFF' style={{}} />
      </View>
    </View>
  )
}