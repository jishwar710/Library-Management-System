from rest_framework.views import exception_handler
from rest_framework.response import Response
from rest_framework import status
from rest_framework.exceptions import (
    ValidationError,
    PermissionDenied,
    AuthenticationFailed,
    NotAuthenticated,
    NotFound,
    ParseError,
    MethodNotAllowed
)
from django.http import Http404
from rest_framework_simplejwt.exceptions import InvalidToken, TokenError
from core.logging import log_warning, log_error


def custom_exception_handler(exc, context):
    """
    Enterprise-Grade Centralized DRF Exception Handler.
    Standardizes all API error responses into unified JSON formats:
    - ValidationError (400)
    - PermissionDenied (403)
    - AuthenticationFailed / NotAuthenticated (401)
    - NotFound / Http404 (404)
    - ParseError (400)
    - MethodNotAllowed (405)
    - Unhandled Exception (500)
    """
    # 1. First, invoke DRF default exception handler to get standard response payload if available
    response = exception_handler(exc, context)

    request = context.get('request')
    request_path = request.path if request else 'unknown path'
    client_ip = request.META.get('REMOTE_ADDR', 'unknown IP') if request else 'unknown IP'
    user_identifier = 'Anonymous'

    if request and hasattr(request, 'user') and request.user and request.user.is_authenticated:
        user_identifier = getattr(request.user, 'email', str(request.user))

    # Log security warnings for auth failures
    if isinstance(exc, (InvalidToken, TokenError)):
        log_warning('users', f"JWT Validation Failure on {request_path} from IP {client_ip}: {str(exc)}")
    elif isinstance(exc, AuthenticationFailed):
        log_warning('users', f"Authentication failure on {request_path} for user '{user_identifier}' from IP {client_ip}")
    elif isinstance(exc, (NotAuthenticated, PermissionDenied)):
        log_warning('users', f"Unauthorized Access Attempt to {request_path} by '{user_identifier}' from IP {client_ip}")

    # 2. Handle Unhandled Exception (DRF returns None for 500 uncaught server errors)
    if response is None or not isinstance(response, Response):
        log_error('core', f"Unhandled Exception on {request_path} by '{user_identifier}': {str(exc)}", exc_info=True)
        return Response(
            {
                "success": False,
                "message": "Unexpected server error",
                "status": status.HTTP_500_INTERNAL_SERVER_ERROR
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )

    http_status = response.status_code

    # 3. Standardize DRF Handled Exception Payloads

    # A. ValidationError
    if isinstance(exc, ValidationError):
        errors_data = response.data
        if isinstance(errors_data, dict) and 'detail' in errors_data and len(errors_data) == 1:
            errors_data = errors_data['detail']

        custom_data = {
            "success": False,
            "message": "Validation Failed",
            "errors": errors_data,
            "status": http_status
        }

    # B. NotFound / Http404
    elif isinstance(exc, (NotFound, Http404)):
        detail_msg = "Resource not found"
        if hasattr(exc, 'detail') and exc.detail:
            if isinstance(exc.detail, str) and exc.detail.strip() and exc.detail not in ("Not found.", "Not found"):
                detail_msg = str(exc.detail)
            elif isinstance(exc.detail, dict) and 'detail' in exc.detail:
                detail_msg = str(exc.detail['detail'])

        custom_data = {
            "success": False,
            "message": detail_msg,
            "status": http_status
        }

    # C. AuthenticationFailed / NotAuthenticated
    elif isinstance(exc, (AuthenticationFailed, NotAuthenticated)):
        detail_msg = "Authentication credentials were not provided."
        if hasattr(exc, 'detail') and exc.detail:
            detail_msg = str(exc.detail)

        custom_data = {
            "success": False,
            "message": detail_msg,
            "status": http_status
        }

    # D. PermissionDenied
    elif isinstance(exc, PermissionDenied):
        detail_msg = "You do not have permission to perform this action."
        if hasattr(exc, 'detail') and exc.detail:
            detail_msg = str(exc.detail)

        custom_data = {
            "success": False,
            "message": detail_msg,
            "status": http_status
        }

    # E. ParseError
    elif isinstance(exc, ParseError):
        detail_msg = "Malformed request payload."
        if hasattr(exc, 'detail') and exc.detail:
            detail_msg = str(exc.detail)

        custom_data = {
            "success": False,
            "message": detail_msg,
            "errors": response.data,
            "status": http_status
        }

    # F. MethodNotAllowed
    elif isinstance(exc, MethodNotAllowed):
        detail_msg = f"Method '{request.method}' not allowed." if request else "Method not allowed."
        if hasattr(exc, 'detail') and exc.detail:
            detail_msg = str(exc.detail)

        custom_data = {
            "success": False,
            "message": detail_msg,
            "status": http_status
        }

    # G. Fallback for any other DRF-handled exceptions
    else:
        msg = "Request processing error"
        if isinstance(response.data, dict) and 'detail' in response.data:
            msg = str(response.data['detail'])
        elif isinstance(response.data, str):
            msg = response.data

        custom_data = {
            "success": False,
            "message": msg,
            "status": http_status
        }
        if isinstance(response.data, dict) and 'errors' in response.data:
            custom_data['errors'] = response.data['errors']

    response.data = custom_data
    return response
