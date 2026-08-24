import './loading-overlay.scss'

const DOT_COUNT = 12

const LoadingOverlay = () => (
    <div className='loading-overlay' role='status' aria-label='Loading'>
        <div className='loading-spinner' aria-hidden='true'>
            {Array.from({ length: DOT_COUNT }, (_, index) => (
                <span key={index} style={{ '--dot-index': index }} />
            ))}
        </div>
    </div>
)

export default LoadingOverlay
