import * as React from "react";
import Svg, { Path } from "react-native-svg";

const PostalCodeIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      stroke={color}
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5.5 6.5h13c2.306 0 3.936 1.826 3.979 4.133.013.687.021 1.475.021 2.367a100 100 0 0 1-.1 4.821c-.04.826-.623 1.495-1.447 1.574-.6.058-1.41.105-2.453.105h-13"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M10.553 19.5c.038.801.088 1.552.127 2.076.031.434.345.796.778.851.303.04.67.073 1.042.073a8.505 8.505 0 0 0 1.042-.073c.433-.055.747-.416.779-.851.038-.524.088-1.276.126-2.076"
    />
    <Path
      stroke={color}
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5.5 6.5c-2.306 0-3.936 1.826-3.979 4.133C1.507 11.421 1.5 12.21 1.5 13a100 100 0 0 0 .1 4.821c.04.826.624 1.495 1.448 1.574.599.058 1.409.105 2.452.105s1.853-.047 2.453-.105c.824-.08 1.407-.747 1.447-1.574A100 100 0 0 0 9.5 13c0-.893-.008-1.68-.021-2.367C9.436 8.325 7.807 6.5 5.5 6.5Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M13 4h1.75c.172 0 .33-.002.473-.003.718-.012 1.277-.53 1.277-1.247 0-.717-.559-1.236-1.277-1.246a29.313 29.313 0 0 0-.473-.004H13V15m-6-4H4"
    />
  </Svg>
);

export default PostalCodeIcon;
