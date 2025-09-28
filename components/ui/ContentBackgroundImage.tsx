import { GlobalStyles } from "@/styles/global";
import { ImageBackground, ImageSourcePropType, View } from "react-native";

type ContentBackgroundImageProps = {
  image: ImageSourcePropType
  children?: React.ReactNode;
};

export default function ContentBackgroundImage({ image, children }: ContentBackgroundImageProps) {
    return (
        <ImageBackground 
            source={image}
            style={{width: '100%', height: '100%'}}
        >
            <View style={GlobalStyles.containterScreen}>
                {children}   
            </View>
        </ImageBackground>
    )
}