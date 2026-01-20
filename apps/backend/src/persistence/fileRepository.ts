import { readFile, writeFile } from 'node:fs/promises'

import { ensureDataFileExists } from '../env'

import type { WizardPersistenceDocument } from './document'
import type { WizardPersistenceRepository } from './wizardService'

export class FileRepository implements WizardPersistenceRepository {
  constructor(private readonly filePath: string) {
    ensureDataFileExists(this.filePath)
  }

  async read(): Promise<WizardPersistenceDocument> {
    const raw = await readFile(this.filePath, 'utf-8')
    return JSON.parse(raw) as WizardPersistenceDocument
  }

  async update(
    mutator: (document: WizardPersistenceDocument) =>
      | WizardPersistenceDocument
      | Promise<WizardPersistenceDocument>,
  ): Promise<WizardPersistenceDocument> {
    const document = await this.read()
    const next = await mutator(document)
    await writeFile(this.filePath, JSON.stringify(next, null, 2), { encoding: 'utf-8' })
    return next
  }
}
