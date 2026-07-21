import logging

def get_logger(module_name: str = 'core') -> logging.Logger:
    """
    Retrieve a named logger configured in Django settings.
    """
    return logging.getLogger(module_name)


def log_info(module_name: str, message: str, *args, **kwargs):
    """
    Log an INFO level message.
    """
    logger = get_logger(module_name)
    logger.info(message, *args, **kwargs)


def log_warning(module_name: str, message: str, *args, **kwargs):
    """
    Log a WARNING level message.
    """
    logger = get_logger(module_name)
    logger.warning(message, *args, **kwargs)


def log_error(module_name: str, message: str, *args, **kwargs):
    """
    Log an ERROR level message.
    """
    logger = get_logger(module_name)
    logger.error(message, *args, **kwargs)


def log_critical(module_name: str, message: str, *args, **kwargs):
    """
    Log a CRITICAL level message.
    """
    logger = get_logger(module_name)
    logger.critical(message, *args, **kwargs)


def log_crud_event(module_name: str, request, event_name: str, resource_id, details: str = "", level: str = "INFO"):
    """
    Helper function to log CRUD events with structured context:
    User, Role, Event Name, Resource ID, and optional Details.
    """
    user_str = "Anonymous"
    role_str = "Anonymous"

    if request and hasattr(request, 'user') and request.user and request.user.is_authenticated:
        user_str = getattr(request.user, 'email', str(request.user))
        role_str = getattr(request.user, 'role', 'Authenticated')

    res_str = f"#{resource_id}" if resource_id is not None else "N/A"
    msg = f"User: {user_str} | Role: {role_str} | Event: {event_name} | Resource ID: {res_str}"
    if details:
        msg += f" | Details: {details}"

    lvl = level.upper()
    if lvl == "INFO":
        log_info(module_name, msg)
    elif lvl == "WARNING":
        log_warning(module_name, msg)
    elif lvl == "ERROR":
        log_error(module_name, msg)
    elif lvl == "CRITICAL":
        log_critical(module_name, msg)
