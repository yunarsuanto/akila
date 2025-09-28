import { ScrollView, View } from "react-native";

type ContentPageBottomProps = {
  children?: React.ReactNode;
};

export default function ContentPageBottom({ children }: ContentPageBottomProps) {
    return (
        <View style={{ flex: 1, borderRadius: 15, backgroundColor: 'white', paddingTop: 10 }}>
            <ScrollView
                style={{ flex: 1, 
                paddingTop: 10
                }}
                contentContainerStyle={{ paddingBottom: 60}}
                showsVerticalScrollIndicator={false}
            >
                <View style={{width: '100%', overflow: 'hidden'}}>
                    {children}
                </View>
            </ScrollView>
        </View>
    )
}