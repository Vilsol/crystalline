/// <reference lib="es2018" />
/// <reference lib="dom" />
/// <reference lib="esnext.disposable" />
export type Result<T> = (
  | {
      /** Whether the call succeeded. */
      readonly ok: true;
      /** The value the call produced. */
      readonly value: T;
    }
  | {
      /** Whether the call succeeded. */
      readonly ok: false;
      /** Why the call failed. */
      readonly error: Error;
    }
) & {
  /** Returns the value, throwing the error if the call failed. */
  unwrap(): T;
  /** Returns the value, or the fallback if the call failed. */
  unwrapOr(fallback: T): T;
};
export declare namespace bindings {
  interface HasOne {
    One(): string;
  }
  interface SampleData {
    readonly Label: string;
  }
  interface SampleMethods {
    One(): string;
    Two(): number;
  }
  function EchoRGB(v: Array<string> | undefined): (Array<string> | undefined);
  function EchoSample(v: bindings.SampleData): Promise<bindings.SampleData>;
  function EchoSchedule(s: Record<string, Date> | undefined): (Record<string, Date> | undefined);
  function ReadSample(got: bindings.HasOne): Promise<string>;
  function SameSample(got: bindings.SampleMethods, want: sample.FnSample | undefined): Promise<boolean>;
}
export declare namespace generic {
  interface PairOfInt {
    First: number;
    Second: number;
    Swapped(): generic.PairOfInt;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface PairOfString {
    First: string;
    Second: string;
    Swapped(): generic.PairOfString;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  function Numbers(): generic.PairOfInt;
  function Strings(): generic.PairOfString;
}
export declare namespace marshal {
  function Brighten(c: string): string;
}
export declare namespace sample {
  interface Awkward {
    readonly Text: string;
    readonly Numbers?: Array<number>;
    readonly Keyed?: Record<number, string>;
    readonly Missing?: Array<string>;
    readonly Empty: Array<string>;
    readonly Nested?: sample.Sample;
    readonly Absent?: sample.Sample;
  }
  interface Base {
    Tag: string;
    Promoted(): string;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface Embedder {
    Base: sample.Base;
    Own: string;
    Direct(): string;
    Promoted(): string;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface Exact {
    Serial: bigint;
    Count: bigint;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface FnSample {
    FirstValue: string;
    SecondValue: number;
    ThirdValue: number;
    A(x: boolean): boolean;
    B(x: boolean): boolean;
    C(x: boolean): Promise<boolean>;
    One(): string;
    Three(): number;
    Two(): number;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface Ledger {
    ID: bigint;
    Balance: bigint;
    Rounded: number;
    memo: string;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  type Phase = 0 | 1 | 2;
  const Phase: {
    readonly PhaseIdle: 0;
    readonly PhaseRunning: 1;
    readonly PhaseDone: 2;
  };
  interface Reading {
    readonly Label: string;
    readonly Values?: Array<number>;
    readonly Peak: sample.Sample;
  }
  interface Recorder {
    Level(): number;
    Record(event: string): void;
  }
  interface Richer {
    Blob?: Uint8Array;
    Lookup?: Record<string, number>;
    MightBeNil?: Array<string>;
    NeverNil: Array<string>;
    Pointed?: sample.FnSample;
    Inner: sample.FnSample;
    Rows?: Array<sample.FnSample>;
    Fixed?: Array<sample.FnSample>;
    Keyed?: Record<string, Readonly<sample.FnSample>>;
    Pointers?: Record<string, sample.FnSample | undefined>;
    Apply(other: sample.Richer): number;
    Configure(s: sample.FnSample): string;
    Fails(): Result<void>;
    FixedLabel(): string;
    KeyedLabel(): string;
    PointerLabel(): string;
    RowLabel(): string;
    WithCallback(cb: (v: string) => number | PromiseLike<number>): Promise<boolean>;
    WithText(cb: (v: string) => string | PromiseLike<string>): Promise<string>;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface Sample {
    readonly At: string;
    readonly Value: number;
  }
  interface Stamped {
    Label: string;
    At: Date;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface Ticker {
    Name: string;
    readonly Events: AsyncIterable<string>;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface Tree {
    Label: string;
    Leaves?: Array<sample.FnSample>;
    ByName?: Record<string, Readonly<sample.FnSample>>;
    Top?: sample.FnSample;
    Stage: sample.Phase;
    Copy(): sample.TreePlain;
    Name(): string;
    /** Releases the Go resources behind this wrapper. */
    release(): void;
    [Symbol.dispose](): void;
  }
  interface FnSamplePlain {
    readonly FirstValue: string;
    readonly SecondValue: number;
    readonly ThirdValue: number;
  }
  interface TreePlain {
    readonly Label: string;
    readonly Leaves?: Array<sample.FnSamplePlain>;
    readonly ByName?: Record<string, sample.FnSamplePlain>;
    readonly Top?: sample.FnSamplePlain;
    readonly Stage: sample.Phase;
  }
  function Advance(p: sample.Phase): sample.Phase;
  function AwkwardValues(nonFinite: boolean): sample.Awkward;
  function Basic(): number;
  function Big(n: number): number;
  function Cancellable(signal: AbortSignal, label: string): Promise<Result<string>>;
  function First(values: AsyncIterable<number>): Promise<number>;
  function FooBar(): sample.FnSample;
  function Keys(ids: Array<number> | undefined, seed: number): number;
  function MakeEmbedder(): sample.Embedder;
  function MakeStamped(): sample.Stamped;
  function MakeTree(): sample.Tree;
  function MayFail(ok: boolean): Result<string>;
  function MaybeStamp(ok: boolean): (Date | undefined);
  function Middle(first: sample.FnSample | undefined, label: string): string;
  function NewExact(): (sample.Exact | undefined);
  function NewLedger(): (sample.Ledger | undefined);
  function NewTicker(): sample.Ticker;
  function OnlyFails(ok: boolean): Result<void>;
  function Rates(): (Record<number, string> | undefined);
  function Readings(count: number): (Array<sample.Reading> | undefined);
  function Replay(r: sample.Recorder, events: Array<string> | undefined): Promise<number>;
  function Rich(): sample.Richer;
  function Stream(count: number): AsyncIterable<string>;
  function Streamable(signal: AbortSignal, ok: boolean): Result<AsyncIterable<number>>;
  function Sum(values: AsyncIterable<number>): Promise<number>;
  function TakesTime(t: Date): string;
  function Ticks(signal: AbortSignal, count: number): AsyncIterable<number>;
  const Titles: Record<number, string> | undefined;
  function Total(nums: Array<number> | undefined): number;
  function TreeData(): sample.TreePlain;
}
export function boot(wasm: string | URL | BufferSource): Promise<{ bindings: typeof bindings; generic: typeof generic; marshal: typeof marshal; sample: typeof sample }>;
export const initializeCrystalline: () => void;