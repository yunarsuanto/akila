import { GlobalStylesValue } from "@/styles/global";
import { Text, View } from "react-native";

type HedearContentProps = {
    title: string
    style?: any
    children?: React.ReactNode;
};

export default function HedearContent({ title, style, children }: HedearContentProps) {
    return (
        <View style={[{flexDirection: 'row', paddingVertical: 10, paddingHorizontal: 20, justifyContent: 'space-between'}, style]}>
            <Text style={{fontFamily: 'Poppins-SemiBold', fontSize: 16, color: GlobalStylesValue.colorInactiveMenu}}>{title}</Text>
        </View>
    )
}