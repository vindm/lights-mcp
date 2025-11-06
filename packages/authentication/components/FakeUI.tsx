import styles from './FakeUI.module.css';

export const FakeUI = () => {
  return (
    <div className='w-screen h-screen absolute z-10 overflow-hidden'>
      <div className='w-full h-full md:bg-black bg-white'>
        <div className={styles.background} />
      </div>
    </div>
  );
};
