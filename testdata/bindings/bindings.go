// Package bindings declares the surface the generated-binding tests exercise.
package bindings

import (
	"github.com/Vilsol/crystalline/bind"
	"github.com/Vilsol/crystalline/testdata/generic"
	"github.com/Vilsol/crystalline/testdata/marshal"
	"github.com/Vilsol/crystalline/testdata/sample"
)

//crystalline:exports
func Exports(r bind.Registry) {
	r.Func(sample.Basic)
	r.Func(sample.FooBar)
	r.Func(sample.Rich)
	r.Func(sample.MayFail)
	r.Func(sample.OnlyFails)
	r.Func(sample.Stream)
	r.Func(sample.Cancellable)
	r.Func(sample.Sum)
	r.Func(sample.First)
	r.Func(sample.Middle)
	r.Func(sample.Ticks)
	r.Func(sample.Keys)
	r.Func(sample.NewTicker)
	r.Func(sample.Readings)
	r.Func(sample.Big)
	r.Func(sample.NewLedger)
	r.Func(sample.NewExact)
	r.Func(sample.Streamable)
	r.Func(sample.Total)
	r.Func(sample.MakeEmbedder)
	r.Func(sample.TakesTime)
	r.Func(sample.MakeStamped)
	r.Func(sample.MaybeStamp)
	r.Func(sample.Rates)
	r.Func(sample.Advance)
	r.Func(sample.Replay)
	r.Func(sample.UseLogger)
	r.Func(SameSample)
	r.Type((*MappedSample)(nil), bind.MarshalledBy(SampleToData, SampleFromData))
	r.Type(SampleData{}, bind.Plain())
	r.Func(EchoSample)

	// Two instantiations of one generic type, so that the marshallers they
	// generate are compiled and run rather than only matched as text.
	r.Func(generic.Strings)
	r.Func(generic.Numbers)

	// A type of the fixture's own, crossing as a string.
	r.Type(marshal.Colour{}, bind.MarshalledBy(marshal.ColourToHex, marshal.ColourFromHex))
	r.Func(marshal.Brighten)

	r.Type(sample.Reading{}, bind.Plain())
	r.Type(sample.Awkward{}, bind.Plain())
	r.Func(sample.AwkwardValues)

	// Tree and FnSample are live, except where a result is asked for as data.
	r.Func(sample.MakeTree)
	r.Func(sample.TreeData, bind.PlainResult())
	r.Type(sample.Tree{}, bind.PlainResult("Copy"))

	// A map whose key names a package but whose element does not.
	r.Value("Titles", map[sample.Kind]string{1: "one"})
}

type HasOne interface {
	One() string
}

// SameSample checks the concrete pointer behind the interface. Calling One
// would give the same answer through a JavaScript adapter.
func SameSample(got HasOne, want *sample.FnSample) bool {
	return got == want
}

// MappedSample has the same contract but takes plain data from JavaScript.
type MappedSample HasOne

type SampleData struct{ Label string }

func SampleToData(v MappedSample) SampleData {
	return SampleData{Label: v.One()}
}

func SampleFromData(d SampleData) (MappedSample, error) {
	return &sample.FnSample{FirstValue: d.Label}, nil
}

func EchoSample(v MappedSample) MappedSample { return v }
