"""Day 77. Run this file once. The client starts its own local stdio server."""
import asyncio
from pathlib import Path
import sys
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client
from mcp.server.fastmcp import FastMCP

app = FastMCP("practice")


@app.tool()
def lookup(order_id: str) -> str:
    """Read one synthetic order."""
    return {"O-123": "shipped"}.get(order_id, "missing")


async def client():
    server = StdioServerParameters(
        command=sys.executable, args=[str(Path(__file__).resolve()), "serve"]
    )
    async with stdio_client(server) as (read, write):
        async with ClientSession(read, write) as session:
            hello = await session.initialize()
            assert hello.capabilities.tools is not None
            tools = (await session.list_tools()).tools
            assert [t.name for t in tools] == ["lookup"]
            print(tools[0].name, tools[0].inputSchema)
            for key, expected in [("O-123", "shipped"), ("O-999", "missing")]:
                result = await session.call_tool("lookup", {"order_id": key})
                assert not result.isError and result.content[0].text == expected
                print(key, expected)


if __name__ == "__main__":
    if sys.argv[1:] == ["serve"]:
        app.run(transport="stdio")
    else:
        asyncio.run(client())
