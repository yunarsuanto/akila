import ArrowDownCircle from "@/assets/icons/ArrowDownCircle";
import ArrowUpCircle from "@/assets/icons/ArrowUpCircle";
import DiamondIcon from "@/assets/icons/DiamondIcon";
import ProfileIcon from "@/assets/icons/ProfileIcon";
import { GlobalStylesValue } from "@/styles/global";
import { Text, View } from "react-native";

type CardListBadgeProps = {
  number: number
  point: number
  name: string
  isUp: boolean
  children?: React.ReactNode
};

export default function CardListBadge({ number, point, name, isUp = true, children }: CardListBadgeProps) {
    return (
        <View style={{backgroundColor: '#F5F5F5', width: '100%', height: 70, borderRadius: 50, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingLeft: 20, paddingRight: 20, marginBottom: 10}}>
            <View>
              <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: GlobalStylesValue.colorInactiveMenu}}>#{number}</Text>
            </View>
            <View>
              <View style={{backgroundColor: '#FFF6C9', width: 60, height: 60, borderRadius: 50, borderWidth: 1, borderColor: '#E8B86C', justifyContent: 'center', alignItems: 'center'}}>
                <ProfileIcon width={30} height={30} color={GlobalStylesValue.colorInactiveMenu} />
              </View>
            </View>
            <View>
              <View style={{width: 141, height: '100%', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'space-around'}}>
                <View>
                  <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 14, color: GlobalStylesValue.colorInactiveMenu}}>{name}</Text>
                  <View style={{backgroundColor: 'white',width: 90, height: 24, borderRadius: 50, borderWidth: 1, borderColor: '#F29898', flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', paddingLeft: 10, paddingRight: 10}}>
                    <DiamondIcon width={24} height={24} color={GlobalStylesValue.colorYellowWhiteTheme} />
                    <Text style={{fontFamily: 'Poppins-Bold', fontSize: 12, color: GlobalStylesValue.colorInactiveMenu}}>{point}</Text>
                  </View>
                </View>
              </View>
            </View>
            <View>
                {isUp? (
                    <ArrowUpCircle width={24} height={24} color="#ADE288" />
                ) : (
                    <ArrowDownCircle width={24} height={24} color="#DC9A9A" />
                )}
            </View>
        </View>
    )
}