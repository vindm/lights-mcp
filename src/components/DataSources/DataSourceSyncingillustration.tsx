import { IPlayerProps, Player } from '@lottiefiles/react-lottie-player';
import organziedAnimation from '#/src/assets/illustartions/organized-lottie.json';

export const DataSourceSyncingillustration = (props: Omit<IPlayerProps, 'src'>) => {
  return <Player {...props} src={organziedAnimation} />;
};
