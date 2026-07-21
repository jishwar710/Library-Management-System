import time
from core.logging import log_info, log_warning, log_error


class RequestResponseLoggingMiddleware:
    """
    Middleware to log details for incoming HTTP requests and outgoing HTTP responses:
    HTTP Method, URL Path, Authenticated User, Role, Status Code, Response Time, and Client IP.
    """
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        start_time = time.time()

        # Process request through Django middleware chain & view execution
        response = self.get_response(request)

        # Calculate response processing duration in milliseconds
        duration_ms = round((time.time() - start_time) * 1000, 2)

        # Extract Client IP
        x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
        if x_forwarded_for:
            client_ip = x_forwarded_for.split(',')[0].strip()
        else:
            client_ip = request.META.get('REMOTE_ADDR', '127.0.0.1')

        # Extract Authenticated User & Role metadata
        user_str = 'Anonymous'
        role_str = 'Anonymous'

        if hasattr(request, 'user') and request.user and request.user.is_authenticated:
            user_str = getattr(request.user, 'email', str(request.user))
            role_str = getattr(request.user, 'role', 'Authenticated')

        method = request.method
        url_path = request.get_full_path()
        status_code = response.status_code

        log_message = (
            f"Method: {method} | URL: {url_path} | Status: {status_code} | "
            f"Duration: {duration_ms}ms | User: {user_str} | Role: {role_str} | IP: {client_ip}"
        )

        # Route log based on HTTP status code level
        if status_code < 400:
            log_info('core', log_message)
        elif 400 <= status_code < 500:
            log_warning('core', log_message)
        else:
            log_error('core', log_message)

        return response
