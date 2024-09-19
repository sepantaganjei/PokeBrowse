import { useState, useEffect } from 'react';
import styles from './Card.module.css';
import { Favorite, FavoriteFilled } from '@carbon/icons-react';
import { Badge } from '@/components/ui/badge/Badge';
import { addFavorite, getFavorites, removeFavorite } from '@/utils/favorites';

interface CardProps {
    index: number;
    name: string;
    types: { type: { name: string } }[]; // Adjusted type to match the API response
    imageUrl: string;
    onToggleFavorite?: () => void; // Optional callback for when favorite is toggled
}

const Card = ({ index, name, types, imageUrl, onToggleFavorite }: CardProps) => {
    const [isFavourite, setIsFavourite] = useState(false);

    useEffect(() => {
        const ids = getFavorites();
        setIsFavourite(ids.indexOf(index) >= 0);
    }, [index]);

    const toggleFavourite = () => {
        if (isFavourite) {
            removeFavorite(index);
        } else {
            addFavorite(index);
        }

        setIsFavourite(!isFavourite);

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
                    {types.map(typeObj => (
                        <Badge key={typeObj.type.name} type={typeObj.type.name} />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Card;
