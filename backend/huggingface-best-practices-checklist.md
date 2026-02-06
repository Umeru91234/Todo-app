# Hugging Face Spaces Best Practices Checklist

## For FastAPI Applications

### Configuration
- [x] Use environment variable for PORT (don't hardcode port numbers)
- [x] Bind to 0.0.0.0 instead of localhost
- [x] Handle graceful startup/shutdown
- [x] Implement proper error handling for asyncio cancellation
- [x] Use asynccontextmanager for application lifecycle

### Runtime
- [x] Single worker configuration suitable for Spaces
- [x] Proper timeout settings for graceful shutdown
- [x] Health check endpoint available
- [x] Minimal resource usage (CPU/RAM)

### Error Handling
- [x] Handle asyncio.CancelledError properly
- [x] Clean shutdown procedures
- [x] Proper exception handling for async operations
- [x] Resource cleanup on shutdown

### Security
- [x] Secure handling of environment variables (secrets)
- [x] Proper CORS configuration
- [x] Validation for all inputs
- [x] JWT token handling

### Performance
- [x] Async/await patterns for I/O operations
- [x] Connection pooling for database
- [x] Caching mechanisms where appropriate
- [x] Efficient data serialization

### Monitoring
- [x] Health check endpoint (/health)
- [x] Proper logging
- [x] Error reporting
- [x] Resource utilization monitoring

### Deployment
- [x] Proper requirements.txt with pinned versions
- [x] Environment configuration files
- [x] Proper Docker configuration (if using)
- [x] Clear documentation for deployment