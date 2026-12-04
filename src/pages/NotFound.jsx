import Button from '../components/ui/Button';

export default function NotFound() {

    return (

        <section className="section">

            <div className="container">

                <h1>404</h1>

                <h2>Page Not Found</h2>

                <p>
                    The page you are looking for does not exist.
                </p>

                <Button
                    to="/"
                    variant="primary"
                    className=""
                    style={{
                        marginTop: 'var(--space-xl)'
                    }}
                >
                    BACK TO HOME
                </Button>

            </div>

        </section>

    );

}