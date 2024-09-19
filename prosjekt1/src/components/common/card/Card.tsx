import React, { useState, useEffect } from 'react';
import styles from './Card.module.css';
import { Favorite, FavoriteFilled } from '@carbon/icons-react';
import { Badge } from '@/components/ui/badge/Badge';

interface CardProps {
    index: number;
    name: string;
    types: string[];
    imageUrl: string;
    onToggleFavorite?: () => void; // Added prop to notify parent of toggle
}

const Card = ({ index, name, types, imageUrl, onToggleFavorite }: CardProps) => {
    const [isFavourite, setIsFavourite] = useState(false);

    useEffect(() => {
        // Check if the card is a favorite when the component mounts
        const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        if (storedFavorites.includes(index)) {
            setIsFavourite(true);
        }
    }, [index]);

    const toggleFavourite = () => {
        setIsFavourite(!isFavourite);

        // Retrieve the current favorites from localStorage
        const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');

        let updatedFavorites;
        if (storedFavorites.includes(index)) {
            // Remove from favorites
            updatedFavorites = storedFavorites.filter((favIndex: number) => favIndex !== index);
        } else {
            // Add to favorites
            updatedFavorites = [...storedFavorites, index];
        }

        // Update localStorage with the new favorites
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));

        // Notify parent of the change if onToggleFavorite is provided
        if (onToggleFavorite) {
            onToggleFavorite();
        }
    };

    return (
        <div className={styles.pokemonCard}>
            <button
                type="button"
                className={`${styles.pokemonHeart} ${isFavourite && styles.isFavourite}`}
                aria-label="Favourite Button"
                onClick={toggleFavourite}
            >
                {isFavourite ? (
                    <FavoriteFilled size={24} data-testid="carbon-icon-favorite-filled" />
                ) : (
                    <Favorite size={24} data-testid="carbon-icon-favorite" />
                )}
            </button>
            <img src={imageUrl} alt={name} className={styles.pokemonImage} />
            <div className={styles.pokemonDetails}>
                <p className={styles.pokemonIndex}>#{index}</p>
                <p className={styles.pokemonName}>{name}</p>
                <div className={styles.badgeWrapper}>
                    {types.map((type) => (
                        <Badge key={type} type={type} />
                    ))}
                </div>
            </div>
        </div>
    );
};

Card.defaultProps = {
    index: 0,
    name: 'Unknown',
    types: [],
    imageUrl: 'https://via.placeholder.com/150', // Placeholder image
};

export default Card;
