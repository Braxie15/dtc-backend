import { ExecArgs } from "@medusajs/framework/types"
import { ContainerRegistrationKeys } from "@medusajs/framework/utils"
import { deleteProductsWorkflow } from "@medusajs/medusa/core-flows"

export default async function ({ container }: ExecArgs) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER)
  const query = container.resolve(ContainerRegistrationKeys.QUERY)

  const { data: products } = await query.graph({
    entity: "product",
    fields: ["id", "title", "handle"],
  })

  if (!products.length) {
    logger.info("No products to delete")
    return
  }

  const ids = products.map((p: any) => p.id)
  logger.info(`Deleting ${ids.length} demo products...`)

  await deleteProductsWorkflow(container).run({
    input: { ids },
  })

  logger.info("All demo products deleted!")
}
