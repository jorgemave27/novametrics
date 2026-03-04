from django.utils.deprecation import MiddlewareMixin

class TenantResolutionMiddleware(MiddlewareMixin):
    """
    Resuelve tenant desde header X-Tenant-ID y lo deja en request.tenant_id
    Si no viene, request.tenant_id = None (permitimos endpoints públicos como register/login).
    """
    def process_request(self, request):
        tenant_id = request.headers.get("X-Tenant-ID")
        request.tenant_id = tenant_id or None
        return None
