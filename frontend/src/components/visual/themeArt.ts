// Згенеровано Codex за даними Марії.
import type { ImageSourcePropType } from 'react-native';
import type { MessageStyle } from '../../profile/types';

const winterNight: ImageSourcePropType = require('../../../assets/visual/winter-night.jpg');

export const themeArt: Record<MessageStyle, ImageSourcePropType> = {
  formal: require('../../../assets/visual/night-mountains.png'),
  zen: require('../../../assets/visual/zen-garden.jpg'),
  humorous: require('../../../assets/visual/humorous-cat.jpg'),
  strict: require('../../../assets/visual/strict-ruins.jpg'),
  winter: winterNight,
};

export const homeBackdropArt: Record<Exclude<MessageStyle, 'formal'>, ImageSourcePropType> = {
  zen: require('../../../assets/visual/home-zen.jpg'),
  humorous: require('../../../assets/visual/home-humorous.jpg'),
  strict: require('../../../assets/visual/home-strict.jpg'),
  winter: winterNight,
};
