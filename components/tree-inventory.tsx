"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  TREE_INVENTORY_DATA,
  ADDITIONAL_EXTRA_TREES_01,
  ADDITIONAL_EXTRA_TREES_02,
  GRAND_TOTAL_TREES,
} from "@/lib/tree-data"
import { Trees, User, Leaf } from "lucide-react"

export function TreeInventory() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold">Contagem de Árvores</h2>
        <p className="text-muted-foreground">Inventário completo das árvores por trabalhador e seção</p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-2 border-primary/20 hover:border-primary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Geral</CardTitle>
            <Trees className="h-5 w-5 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-primary">{GRAND_TOTAL_TREES.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">árvores no total</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-secondary/20 hover:border-secondary/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Trabalhadores</CardTitle>
            <User className="h-5 w-5 text-secondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-secondary">{TREE_INVENTORY_DATA.length}</div>
            <p className="text-xs text-muted-foreground">trabalhadores ativos</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-accent/20 hover:border-accent/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Talhões Extras</CardTitle>
            <Leaf className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-accent">
              {(ADDITIONAL_EXTRA_TREES_01 + ADDITIONAL_EXTRA_TREES_02).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">árvores extras (02 talhões)</p>
          </CardContent>
        </Card>

        <Card className="border-2 border-chart-3/20 hover:border-chart-3/50 transition-colors">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Média por Trabalhador</CardTitle>
            <Trees className="h-5 w-5 text-chart-3" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-chart-3">
              {Math.round(
                TREE_INVENTORY_DATA.reduce((acc, w) => acc + w.totalTrees + (w.extraTrees || 0), 0) /
                  TREE_INVENTORY_DATA.length,
              ).toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">árvores por trabalhador</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Worker Breakdown */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Detalhamento por Trabalhador</CardTitle>
          <CardDescription>Seções e contagem de árvores atribuídas a cada trabalhador</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {TREE_INVENTORY_DATA.map((worker) => (
              <div
                key={worker.id}
                className="border-2 rounded-lg p-4 space-y-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Badge variant="outline" className="text-lg font-bold px-3 py-1 border-2">
                      {worker.code}
                    </Badge>
                    <h3 className="text-xl font-semibold capitalize">{worker.workerName}</h3>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {(worker.totalTrees + (worker.extraTrees || 0)).toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">árvores totais</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {worker.sections.map((section) => (
                    <div
                      key={section.section}
                      className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg p-3 text-center border border-primary/20 hover:border-primary/50 transition-colors"
                    >
                      <div className="text-sm font-medium text-muted-foreground">{section.section}</div>
                      <div className="text-lg font-bold text-primary">{section.treeCount.toLocaleString()}</div>
                    </div>
                  ))}
                </div>

                {worker.extraTrees && (
                  <div className="flex items-center gap-2 text-sm">
                    <Badge variant="secondary" className="border-2">
                      Extra
                    </Badge>
                    <span className="font-medium">{worker.extraTrees} árvores extras</span>
                  </div>
                )}
              </div>
            ))}

            {/* Extra Talhão 01 */}
            <div className="border-2 rounded-lg p-4 bg-gradient-to-br from-accent/5 to-secondary/5 hover:border-accent/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="text-lg font-bold px-3 py-1 border-2 bg-accent/10">
                    01
                  </Badge>
                  <h3 className="text-xl font-semibold">Extra Adicional</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent">{ADDITIONAL_EXTRA_TREES_01.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">árvores extras</div>
                </div>
              </div>
            </div>

            <div className="border-2 rounded-lg p-4 bg-gradient-to-br from-secondary/5 to-primary/5 hover:border-secondary/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="text-lg font-bold px-3 py-1 border-2 bg-secondary/10">
                    02
                  </Badge>
                  <h3 className="text-xl font-semibold">Extra Adicional</h3>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-secondary">{ADDITIONAL_EXTRA_TREES_02.toLocaleString()}</div>
                  <div className="text-sm text-muted-foreground">árvores extras</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Table */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle>Resumo da Contagem</CardTitle>
          <CardDescription>Visão geral consolidada</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-2">
                <TableHead>Código</TableHead>
                <TableHead>Trabalhador</TableHead>
                <TableHead className="text-right">Seções</TableHead>
                <TableHead className="text-right">Total Base</TableHead>
                <TableHead className="text-right">Extras</TableHead>
                <TableHead className="text-right">Total Final</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {TREE_INVENTORY_DATA.map((worker) => (
                <TableRow key={worker.id} className="hover:bg-primary/5 transition-colors">
                  <TableCell>
                    <Badge variant="outline" className="border-2">
                      {worker.code}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium capitalize">{worker.workerName}</TableCell>
                  <TableCell className="text-right">{worker.sections.length}</TableCell>
                  <TableCell className="text-right font-medium">{worker.totalTrees.toLocaleString()}</TableCell>
                  <TableCell className="text-right">{worker.extraTrees?.toLocaleString() || "-"}</TableCell>
                  <TableCell className="text-right font-bold text-primary">
                    {(worker.totalTrees + (worker.extraTrees || 0)).toLocaleString()}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="hover:bg-accent/5 transition-colors border-2">
                <TableCell>
                  <Badge variant="outline" className="border-2 bg-accent/10">
                    01
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">Extra Adicional</TableCell>
                <TableCell className="text-right">-</TableCell>
                <TableCell className="text-right">-</TableCell>
                <TableCell className="text-right">{ADDITIONAL_EXTRA_TREES_01.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold text-accent">
                  {ADDITIONAL_EXTRA_TREES_01.toLocaleString()}
                </TableCell>
              </TableRow>
              <TableRow className="hover:bg-secondary/5 transition-colors border-2">
                <TableCell>
                  <Badge variant="outline" className="border-2 bg-secondary/10">
                    02
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">Extra Adicional</TableCell>
                <TableCell className="text-right">-</TableCell>
                <TableCell className="text-right">-</TableCell>
                <TableCell className="text-right">{ADDITIONAL_EXTRA_TREES_02.toLocaleString()}</TableCell>
                <TableCell className="text-right font-bold text-secondary">
                  {ADDITIONAL_EXTRA_TREES_02.toLocaleString()}
                </TableCell>
              </TableRow>
              <TableRow className="bg-gradient-to-r from-primary/10 to-secondary/10 font-bold border-2 hover:from-primary/15 hover:to-secondary/15">
                <TableCell colSpan={3}>Total Geral</TableCell>
                <TableCell className="text-right">
                  {TREE_INVENTORY_DATA.reduce((acc, w) => acc + w.totalTrees, 0).toLocaleString()}
                </TableCell>
                <TableCell className="text-right">
                  {(ADDITIONAL_EXTRA_TREES_01 + ADDITIONAL_EXTRA_TREES_02).toLocaleString()}
                </TableCell>
                <TableCell className="text-right text-primary">{GRAND_TOTAL_TREES.toLocaleString()}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
