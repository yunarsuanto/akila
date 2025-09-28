import * as React from "react";
import Svg, { Path } from "react-native-svg";

const ClassLessonIcon = ({color = '#383838', width = 10, height = 10, ...props}) => (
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
      d="M12.5 15c3.995-.009 6.686-.117 8.256-.207 1.038-.06 1.876-.796 1.996-1.829C22.879 11.88 23 10.25 23 8c0-2.25-.122-3.88-.248-4.965-.12-1.032-.958-1.768-1.995-1.828C19.12 1.113 16.27 1 12 1c-.343 0-.676 0-1 .002M6.25 17v5.5M3 4.75a3.25 3.25 0 1 0 6.5 0 3.25 3.25 0 0 0-6.5 0Z"
    />
    <Path
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M14.27 8.169c.312.018.596.19.662.495.072.328.114.837-.017 1.552-.071.39-.404.67-.798.725L10 11.5l-.9 9.66c-.06.642-.525 1.171-1.165 1.245a14.49 14.49 0 0 1-3.31.002c-.67-.074-1.15-.637-1.187-1.31l-.309-5.658c-.43-.022-.86-.053-1.289-.091a.91.91 0 0 1-.827-.945c.059-1.885.297-3.608.495-4.758a1.856 1.856 0 0 1 1.757-1.53c3.479-.17 7.42-.152 11.005.054v0Z"
    />
  </Svg>
);

export default ClassLessonIcon;
