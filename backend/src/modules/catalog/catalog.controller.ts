import { Controller, Get, ServiceUnavailableException } from "@nestjs/common";
import type { School } from "@prisma/client";
import { db } from "../../common/db";

const schoolsTtlMs = 60_000;
let schoolsCache: { items: School[]; expiresAt: number } | null = null;
let schoolsPending: Promise<School[]> | null = null;

@Controller()
export class CatalogController {
  @Get("health")
  async health() {
    try {
      await db.$queryRaw`SELECT 1`;
    } catch {
      throw new ServiceUnavailableException("Chưa kết nối được cơ sở dữ liệu.");
    }
    return { ok: true };
  }
  @Get("schools") async schools() {
    const now = Date.now();
    if (schoolsCache && now < schoolsCache.expiresAt) return schoolsCache.items;
    schoolsPending ??= db.school
      .findMany({ orderBy: { name: "asc" } })
      .then((items) => {
        if (items.length > 0) {
          schoolsCache = { items, expiresAt: Date.now() + schoolsTtlMs };
        }
        return items;
      })
      .finally(() => {
        schoolsPending = null;
      });
    return schoolsPending;
  }
  @Get("categories") categories() {
    return db.category.findMany({
      where: { active: true },
      orderBy: { name: "asc" },
    });
  }
}
