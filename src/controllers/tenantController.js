import { prisma } from "../db.js";

export async function createTenant(req, res) {
  try {
    const { name, shopifyStoreDomain, shopifyAccessToken } = req.body;

    if (!name || !shopifyStoreDomain || !shopifyAccessToken) {
      return res.status(400).json({ error: "name, shopifyStoreDomain, shopifyAccessToken are required" });
    }

    const tenant = await prisma.tenant.create({
      data: {
        name,
        shopifyStoreDomain,
        shopifyAccessToken,
      },
    });

    res.json({
      message: "Tenant created successfully",
      tenant,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create tenant", details: err.message });
  }
}
