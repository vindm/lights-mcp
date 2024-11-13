import { IPlayerProps, Player } from '@lottiefiles/react-lottie-player';
import organziedAnimation from '#/src/assets/illustrations/organized-lottie.json';

const DataSourceSyncingillustration = (props: Omit<IPlayerProps, 'src'>) => {
  return <Player {...props} src={organziedAnimation} />;
};

export default DataSourceSyncingillustration;
