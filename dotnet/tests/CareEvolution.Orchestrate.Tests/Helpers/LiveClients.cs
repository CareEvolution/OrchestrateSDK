namespace CareEvolution.Orchestrate.Tests.Helpers;

internal static class LiveClients
{
    public static OrchestrateApi CreateOrchestrateApi(HttpClient httpClient) => new(httpClient);

    public static IdentityApi CreateIdentityApi(HttpClient httpClient, string? url = null) =>
        new(httpClient, new IdentityApiOptions { Url = url, MetricsKey = string.Empty });

    public static IdentityMonitoringApi CreateIdentityMonitoringApi(HttpClient httpClient) =>
        new IdentityApi(httpClient, new IdentityApiOptions { ApiKey = string.Empty }).Monitoring;

    public static IdentityApi CreateStatelessIdentityApi(HttpClient httpClient)
    {
        var url = Environment.GetEnvironmentVariable("ORCHESTRATE_TEST_STATELESS_IDENTITY_URL");
        return CreateIdentityApi(httpClient, string.IsNullOrWhiteSpace(url) ? null : url);
    }

    public static LocalHashingApi CreateLocalHashingApi(HttpClient httpClient) => new(httpClient);
}
