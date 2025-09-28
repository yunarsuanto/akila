import { LinearGradient } from "expo-linear-gradient";

type CardGradientProps = {
  firstcolor: string;
  secondColor: string;
  width: any;
  height: any;
  style?: any;
  children?: React.ReactNode;
};

export default function CardGradient({ firstcolor = 'white', secondColor = 'white', width = 50, height = 50, style, children }: CardGradientProps) {
    return (
        <LinearGradient
            colors={[firstcolor, secondColor]}
            start={{ x: 1, y: 0.5 }}
            end={{ x: 0, y: 0 }}
            style={[{width: width, height: height, borderRadius: 15}, style]}
        >
            {children}
        </LinearGradient>
    )
}