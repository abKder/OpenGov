import React from 'react';
import styles from './Skeleton.module.css';

const Skeleton = ({ type = 'text', width, height, style }) => {
    const classes = `${styles.skeleton} ${styles[type]}`;

    return (
        <div
            className={classes}
            style={{
                width: width || '100%',
                height: height || (type === 'title' ? '2rem' : '1rem'),
                ...style
            }}
        />
    );
};

export default Skeleton;
