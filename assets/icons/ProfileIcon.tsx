import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ProfileIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
  <Svg
    width={width}
    height={height}
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M7.783 17.4c-1.1.632-3.986 1.922-2.229 3.536.859.788 1.816 1.352 3.017 1.352h6.858c1.202 0 2.158-.564 3.017-1.352 1.757-1.614-1.128-2.904-2.229-3.537-2.58-1.48-5.854-1.48-8.434 0Zm7.717-7.111a3.5 3.5 0 1 1-6.999 0 3.5 3.5 0 0 1 6.999 0Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M2.854 16.288A9.9 9.9 0 0 1 2 12.255c0-5.506 4.477-9.966 10-9.966s10 4.461 10 9.966a9.9 9.9 0 0 1-.854 4.034"
    />
  </Svg>
);

export default ProfileIcon;
