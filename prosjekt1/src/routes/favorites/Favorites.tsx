import Card from '@/components/common/card/Card'; 
import { useFavorites } from '@/hooks/useFavorites'; 
import ErrorPage from '../errors/errorPage';
import Loader from '@/components/common/loader/Loader';

const Favorites = () => {
    const { favoritePokemonData, isLoading, error, toggleFavorite } = useFavorites();

    if (isLoading) {
        return (
            <div>
                <Loader />
            </div>
        );
    }
    if (error) return <ErrorPage />;

    return (
        <div>
            <h1>Favorites</h1>
            <div>
                {favoritePokemonData && favoritePokemonData.length > 0 ? (
                    favoritePokemonData.map(pokemon => (
                        <Card
                            key={pokemon.id}
                            index={pokemon.id}
                            name={pokemon.name}
                            types={pokemon.types}
                            imageUrl={pokemon.sprites.other['official-artwork'].front_default}
                            onToggleFavorite={() => toggleFavorite(pokemon.id)}
                        />
                    ))
                ) : (
                    <p>No favorite Pokémon found.</p>
                )}
            </div>
        </div>
    );
};

export default Favorites;
