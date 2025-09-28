import { View } from "react-native";

type ContentPageTopProps = {
  children?: React.ReactNode;
};

export default function ContentPageTop({ children }: ContentPageTopProps) {
    return (
        <View style={{minHeight: 100, marginTop: 90}}>
            <View style={{paddingHorizontal: 5}}>
                {children}
            </View>
        </View>
    )
}