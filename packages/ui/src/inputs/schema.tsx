// Copyright (©) 2025 - Zenlit Technology Solutions, Shivam - All Rights Reserved, Proprietary
// and confidential. Unauthorized copying of this file, via any medium is strictly prohibited

type ValidateFunction<T> = (value: T, formData?: any) => string | undefined

interface BaseSchema {
  required?: boolean | string
  validate?: ValidateFunction<any>
}

interface PatternValidation {
  value: RegExp
  message: string
}

interface StringSchema extends BaseSchema {
  type: 'string'
  minLength?: number
  maxLength?: number
  pattern?: PatternValidation
}

interface NumberSchema extends BaseSchema {
  type: 'number'
  valueAsNumber?: boolean
  min?: number
  max?: number
}

interface BooleanSchema extends BaseSchema {
  type: 'boolean'
}

interface ObjectSchema<T extends FormSchema> extends BaseSchema {
  type: 'object'
  schema: T
}

export type SchemaType<T extends FormSchema = any> = StringSchema | NumberSchema | BooleanSchema | ObjectSchema<T>

interface TypeMap {
  string: string
  number: number
  boolean: boolean
  object: any
}

type InferType<T extends SchemaType> = T extends ObjectSchema<infer U> ? InferSchemaType<U> : TypeMap[T['type']]

export type FormSchema = Record<string, SchemaType>

export type InferSchemaType<T extends FormSchema> = {
  [K in keyof T]: InferType<T[K]>
}

// Private symbol for build method
const BUILD_SYMBOL = Symbol('build')

interface SchemaBuilder<T extends SchemaType> {
  required(message?: string): SchemaBuilder<T>
  validate(fn: ValidateFunction<InferType<T>>): SchemaBuilder<T>

  [BUILD_SYMBOL](): T
}

abstract class BaseSchemaBuilder<T extends SchemaType> implements SchemaBuilder<T> {
  protected rule: T

  constructor(type: T['type']) {
    this.rule = { type } as T
  }

  required(message?: string) {
    this.rule.required = message ?? true
    return this
  }

  validate(fn: ValidateFunction<InferType<T>>) {
    this.rule.validate = fn
    return this
  }

  [BUILD_SYMBOL]() {
    return this.rule
  }
}

class StringSchemaBuilder extends BaseSchemaBuilder<StringSchema> {
  constructor() {
    super('string')
  }

  minLength(length: number) {
    this.rule.minLength = length
    return this
  }

  maxLength(length: number) {
    this.rule.maxLength = length
    return this
  }

  pattern(pattern: PatternValidation) {
    this.rule.pattern = pattern
    return this
  }
}

class NumberSchemaBuilder extends BaseSchemaBuilder<NumberSchema> {
  constructor() {
    super('number')
  }

  min(value: number) {
    this.rule.min = value
    return this
  }

  valueAsNumber() {
    this.rule.valueAsNumber = true
    return this
  }

  max(value: number) {
    this.rule.max = value
    return this
  }
}

class BooleanSchemaBuilder extends BaseSchemaBuilder<BooleanSchema> {
  constructor() {
    super('boolean')
  }
}

class ObjectSchemaBuilder<T extends FormSchema> extends BaseSchemaBuilder<ObjectSchema<T>> {
  constructor(schema: T) {
    super('object')
    this.rule.schema = schema
  }
}

export const s = {
  string: () => new StringSchemaBuilder(),
  number: () => new NumberSchemaBuilder(),
  boolean: () => new BooleanSchemaBuilder(),
  object: <T extends FormSchema>(schema: T) => new ObjectSchemaBuilder(schema),
}

export function createFormSchema<T extends FormSchema>(schemaBuilder: { [K in keyof T]: SchemaBuilder<T[K]> }) {
  const schema: any = {}
  for (const key in schemaBuilder) {
    schema[key] = schemaBuilder[key][BUILD_SYMBOL]()
  }
  return schema as T
}
