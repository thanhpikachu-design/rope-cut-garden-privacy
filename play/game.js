//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.sort === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'sort', {value: function (compareFunction) {
      compareFunction = compareFunction || function (a, b) {
        if (a < b)
          return -1;
        if (a > b)
          return 1;
        if (a === b) {
          if (a !== 0)
            return 0;
          var ia = 1 / a;
          return ia === 1 / b ? 0 : ia < 0 ? -1 : 1;
        }
        return a !== a ? b !== b ? 0 : 1 : -1;
      };
      return Array.prototype.sort.call(this, compareFunction || totalOrderComparator);
    }});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
if (typeof Math.hypot === 'undefined') {
  Math.hypot = function () {
    var y = 0;
    var length = arguments.length;
    for (var i = 0; i < length; i++) {
      if (arguments[i] === Infinity || arguments[i] === -Infinity) {
        return Infinity;
      }
      y += arguments[i] * arguments[i];
    }
    return Math.sqrt(y);
  };
}
if (typeof String.prototype.startsWith === 'undefined') {
  Object.defineProperty(String.prototype, 'startsWith', {value: function (searchString, position) {
    position = position || 0;
    return this.lastIndexOf(searchString, position) === position;
  }});
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['RopeCutGarden:web'] = factory(typeof globalThis['RopeCutGarden:web'] === 'undefined' ? {} : globalThis['RopeCutGarden:web']);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  var hypot = Math.hypot;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForInterface(Comparable, 'Comparable');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char', VOID, VOID, [Comparable]);
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForInterface(MutableIterable, 'MutableIterable');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum', VOID, VOID, [Comparable]);
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0, [Comparable]);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [MutableIterable, Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [KtList, Collection, MutableIterable]);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(SubList, 'SubList', VOID, AbstractMutableList, [RandomAccess]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [Collection, MutableIterable, KtSet]);
  initMetadataForCompanion(Companion_2);
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [KtList, Collection, MutableIterable, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [MutableIterable, Collection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [Collection, MutableIterable, KtSet]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.r5(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashMap, 'LinkedHashMap', LinkedHashMap_init_$Create$, HashMap, [KtMap]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(KClassImpl, 'KClassImpl');
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForInterface(KProperty0, 'KProperty0');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForClass(SubList_0, 'SubList', VOID, AbstractList, [RandomAccess]);
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForCompanion(Companion_4);
  initMetadataForCompanion(Companion_5);
  initMetadataForCompanion(Companion_6);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForObject(NaturalOrderComparator, 'NaturalOrderComparator', VOID, VOID, [Comparator]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
  initMetadataForCompanion(Companion_7);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForClass(Hud, 'Hud', Hud);
  initMetadataForClass(Game, 'Game');
  initMetadataForClass(Phase, 'Phase', VOID, Enum);
  initMetadataForClass(Coach, 'Coach', VOID, Enum);
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(Beat, 'Beat', Beat);
  initMetadataForObject(Pace, 'Pace');
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(Steady, 'Steady', Steady);
  initMetadataForClass(Gift, 'Gift');
  initMetadataForClass(Aid, 'Aid', VOID, Enum);
  initMetadataForCompanion(Companion_11);
  initMetadataForClass(Save, 'Save');
  initMetadataForClass(StreakDay, 'StreakDay');
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(Civil, 'Civil');
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(Fx, 'Fx', Fx);
  initMetadataForObject(Glyphs, 'Glyphs');
  initMetadataForClass(Blend, 'Blend', VOID, Enum);
  initMetadataForClass(Cull, 'Cull', VOID, Enum);
  initMetadataForClass(Batch, 'Batch');
  initMetadataForClass(Program, 'Program');
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(Shape, 'Shape');
  initMetadataForObject(M4, 'M4');
  initMetadataForClass(Look, 'Look');
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(Scene, 'Scene');
  initMetadataForObject(Frame, 'Frame');
  initMetadataForClass(SplittableRandom, 'SplittableRandom');
  initMetadataForClass(ByteReader, 'ByteReader');
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Level, 'Level');
  initMetadataForClass(Thing, 'Thing');
  initMetadataForClass(Kind, 'Kind', VOID, Enum);
  initMetadataForClass(Deed, 'Deed');
  initMetadataForClass(Phase_0, 'Phase', VOID, Enum);
  initMetadataForCompanion(Companion_17);
  initMetadataForClass(Play, 'Play');
  initMetadataForClass(RopeView, 'RopeView');
  initMetadataForClass(Cue, 'Cue', VOID, Enum);
  initMetadataForCompanion(Companion_18);
  initMetadataForClass(World, 'World');
  initMetadataForClass(Cues, 'Cues', Cues);
  initMetadataForClass(Store, 'Store');
  initMetadataForObject(Ease, 'Ease');
  initMetadataForClass(run$host$1);
  initMetadataForClass(Mesh, 'Mesh');
  initMetadataForClass(WebGpu, 'WebGpu');
  //endregion
  function CharSequence() {
  }
  function Comparable() {
  }
  function Number_0() {
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function toList(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        tmp = emptyList();
        break;
      case 1:
        tmp = listOf(_this__u8e3s4[0]);
        break;
      default:
        // Inline function 'kotlin.collections.copyOf' call

        // Inline function 'kotlin.collections.copyOf' call

        // Inline function 'kotlin.js.asDynamic' call

        var tmp$ret$0 = _this__u8e3s4.slice();
        tmp = asList(tmp$ret$0);
        break;
    }
    return tmp;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function sortedArray(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      return _this__u8e3s4;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.slice();
    sort_0(this_0);
    return this_0;
  }
  function average(_this__u8e3s4) {
    var sum = 0.0;
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
      count = count + 1 | 0;
    }
    return count === 0 ? NaN : sum / count;
  }
  function contains(_this__u8e3s4, element) {
    return indexOf_0(_this__u8e3s4, element) >= 0;
  }
  function indexOf_0(_this__u8e3s4, element) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (element === _this__u8e3s4[index]) {
          return index;
        }
      }
       while (inductionVariable <= last);
    return -1;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.e(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.e(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.e(truncated);
    }
    buffer.e(postfix);
    return buffer;
  }
  function plus(_this__u8e3s4, element) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.i() + 1 | 0);
    result.m(_this__u8e3s4);
    result.n(element);
    return result;
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.i() : false) ? _this__u8e3s4.o(index) : null;
  }
  function plus_0(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.i() + elements.i() | 0);
      result.m(_this__u8e3s4);
      result.m(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.i())
        return toList_0(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      list.n(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function sorted(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      if (_this__u8e3s4.i() <= 1)
        return toList_0(_this__u8e3s4);
      // Inline function 'kotlin.collections.toTypedArray' call
      var tmp = copyToArray(_this__u8e3s4);
      // Inline function 'kotlin.apply' call
      var this_0 = isArray(tmp) ? tmp : THROW_CCE();
      sort(this_0);
      return asList(this_0);
    }
    // Inline function 'kotlin.apply' call
    var this_1 = toMutableList(_this__u8e3s4);
    sort_1(this_1);
    return this_1;
  }
  function toList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.i()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.o(0);
          } else {
            tmp_0 = _this__u8e3s4.f().h();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList_0(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList(_this__u8e3s4));
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.p())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.o(get_lastIndex_0(_this__u8e3s4));
  }
  function lastOrNull(_this__u8e3s4) {
    return _this__u8e3s4.p() ? null : _this__u8e3s4.o(_this__u8e3s4.i() - 1 | 0);
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.h();
    }
  }
  function toMutableList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList_0(_this__u8e3s4);
    return toCollection(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function toMutableList_0(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.p())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.o(0);
  }
  function toCollection(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      destination.n(item);
    }
    return destination;
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_7().q_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_8.r(_this__u8e3s4, to, -1);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return compare(_this__u8e3s4, maximumValue) > 0 ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost_1(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.s_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).f = function () {
    return this.s_1.f();
  };
  function getOrNull_1(_this__u8e3s4, index) {
    return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.t_1, other instanceof Char ? other.t_1 : THROW_CCE());
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.t_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.u_1 = _Char___init__impl__6a9atx(0);
    this.v_1 = _Char___init__impl__6a9atx(65535);
    this.w_1 = _Char___init__impl__6a9atx(55296);
    this.x_1 = _Char___init__impl__6a9atx(56319);
    this.y_1 = _Char___init__impl__6a9atx(56320);
    this.z_1 = _Char___init__impl__6a9atx(57343);
    this.a1_1 = _Char___init__impl__6a9atx(55296);
    this.b1_1 = _Char___init__impl__6a9atx(57343);
    this.c1_1 = 2;
    this.d1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.t_1 = value;
  }
  protoOf(Char).e1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.t_1, other);
  };
  protoOf(Char).d = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.t_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.t_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.t_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function MutableIterable() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.o1_1 = name;
    this.p1_1 = ordinal;
  }
  protoOf(Enum).q1 = function (other) {
    return compareTo(this.p1_1, other.p1_1);
  };
  protoOf(Enum).d = function (other) {
    return this.q1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.o1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.r1_1 = new Long(0, -2147483648);
    this.s1_1 = new Long(-1, 2147483647);
    this.t1_1 = 8;
    this.u1_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.v1_1 = low;
    this.w1_1 = high;
  }
  protoOf(Long).x1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).d = function (other) {
    return this.x1(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function FunctionAdapter() {
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function longArray(size) {
    var tmp0 = 'LongArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), new Long(0, 0));
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  var longArrayClass;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.v1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 === other.w1_1 && _this__u8e3s4.v1_1 === other.v1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.v1_1 ^ l.w1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 < 0;
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.v1_1 >= 0 ? _this__u8e3s4.v1_1 : 4.294967296E9 + _this__u8e3s4.v1_1;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.w1_1 === 0 && _this__u8e3s4.v1_1 === 0;
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.w1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.w1_1 & 65535;
    var a16 = _this__u8e3s4.v1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.v1_1 & 65535;
    var b48 = other.w1_1 >>> 16 | 0;
    var b32 = other.w1_1 & 65535;
    var b16 = other.v1_1 >>> 16 | 0;
    var b00 = other.v1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.w1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.w1_1 & 65535;
    var a16 = _this__u8e3s4.v1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.v1_1 & 65535;
    var b48 = other.w1_1 >>> 16 | 0;
    var b32 = other.w1_1 & 65535;
    var b16 = other.v1_1 >>> 16 | 0;
    var b00 = other.v1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.v1_1 & 1) === 1;
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.v1_1, ~_this__u8e3s4.w1_1);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.v1_1 >>> numBits_0 | 0 | _this__u8e3s4.w1_1 << (32 - numBits_0 | 0), _this__u8e3s4.w1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.w1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.w1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.v1_1 << numBits_0, _this__u8e3s4.w1_1 << numBits_0 | (_this__u8e3s4.v1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.v1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
  }
  function bitwiseXor(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.v1_1 ^ other.v1_1, _this__u8e3s4.w1_1 ^ other.w1_1);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.v1_1 >>> numBits_0 | 0 | _this__u8e3s4.w1_1 << (32 - numBits_0 | 0), _this__u8e3s4.w1_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.w1_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.w1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function isLongArray(a) {
    _init_properties_boxedLong_kt__v24qrw();
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function longArrayClass$lambda(it) {
    _init_properties_boxedLong_kt__v24qrw();
    return !(it == null) ? isLongArray(it) : false;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp = Array;
      longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.d(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function THROW_IAE(msg) {
    throw IllegalArgumentException_init_$Create$_0(msg);
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Number(a);
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
  }
  function getPropertyRefClass(obj, metadata, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    var symbol = superType.Symbol;
    if (symbol != null) {
      // Inline function 'kotlin.js.asDynamic' call
      obj[symbol] = true;
    }
    Object.assign(obj, superType.prototype);
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    callable.callableName = name;
    callable.$flags = flags;
    callable.$arity = arity;
    callable.$id = signatureId;
    callable.$bound = bounds;
    return callable;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isComparable(value) {
    var type = typeof value;
    return type === 'string' || type === 'boolean' || isNumber(value) || isInterface(value, Comparable);
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.a2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.a2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function fill_1(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_4.a2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf_1(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Float32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Float32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function sort(_this__u8e3s4) {
    if (_this__u8e3s4.length > 1) {
      sortArray(_this__u8e3s4);
    }
  }
  function sort_0(_this__u8e3s4) {
    // Inline function 'kotlin.js.nativeSort' call
    var comparison = undefined;
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.sort(comparison);
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().b2_1, ch);
    var diff = ch - Digit_getInstance().b2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.b2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_4.a2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_4.a2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function sort_1(_this__u8e3s4) {
    collectionsSort(_this__u8e3s4, naturalOrder());
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function collectionsSort(list, comparator) {
    if (list.i() <= 1)
      return Unit_instance;
    var array = copyToArray(list);
    sortArrayWith(array, comparator);
    var inductionVariable = 0;
    var last = array.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        list.c2(i, array[i]);
      }
       while (inductionVariable < last);
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).m = function (elements) {
    this.d2();
    var modified = false;
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (this.n(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).d2 = function () {
  };
  function IteratorImpl($outer) {
    this.g2_1 = $outer;
    this.e2_1 = 0;
    this.f2_1 = -1;
  }
  protoOf(IteratorImpl).g = function () {
    return this.e2_1 < this.g2_1.i();
  };
  protoOf(IteratorImpl).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.e2_1;
    this.e2_1 = _unary__edvuaz + 1 | 0;
    tmp.f2_1 = _unary__edvuaz;
    return this.g2_1.o(this.f2_1);
  };
  protoOf(IteratorImpl).h2 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.f2_1 === -1)) {
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.g2_1.j2(this.f2_1);
    this.e2_1 = this.f2_1;
    this.f2_1 = -1;
  };
  function SubList(list, fromIndex, toIndex) {
    AbstractMutableList.call(this);
    this.l2_1 = list;
    this.m2_1 = fromIndex;
    this.n2_1 = 0;
    Companion_instance_4.a2(this.m2_1, toIndex, this.l2_1.i());
    this.n2_1 = toIndex - this.m2_1 | 0;
  }
  protoOf(SubList).o2 = function (index, element) {
    Companion_instance_4.p2(index, this.n2_1);
    this.l2_1.o2(this.m2_1 + index | 0, element);
    this.n2_1 = this.n2_1 + 1 | 0;
  };
  protoOf(SubList).o = function (index) {
    Companion_instance_4.q2(index, this.n2_1);
    return this.l2_1.o(this.m2_1 + index | 0);
  };
  protoOf(SubList).j2 = function (index) {
    Companion_instance_4.q2(index, this.n2_1);
    var result = this.l2_1.j2(this.m2_1 + index | 0);
    this.n2_1 = this.n2_1 - 1 | 0;
    return result;
  };
  protoOf(SubList).c2 = function (index, element) {
    Companion_instance_4.q2(index, this.n2_1);
    return this.l2_1.c2(this.m2_1 + index | 0, element);
  };
  protoOf(SubList).i = function () {
    return this.n2_1;
  };
  protoOf(SubList).d2 = function () {
    return this.l2_1.d2();
  };
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.i2_1 = 0;
  }
  protoOf(AbstractMutableList).n = function (element) {
    this.d2();
    this.o2(this.i(), element);
    return true;
  };
  protoOf(AbstractMutableList).f = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).f1 = function (element) {
    return this.r2(element) >= 0;
  };
  protoOf(AbstractMutableList).r2 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).h1 = function (fromIndex, toIndex) {
    return new SubList(this, fromIndex, toIndex);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.s2(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_4.t2(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.w2_1 = null;
    this.x2_1 = null;
  }
  protoOf(AbstractMutableMap).y2 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).z2 = function () {
    var tmp0_elvis_lhs = this.x2_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.y2();
      this.x2_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).d2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_6.e3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_6.f3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.l_1 = true;
    tmp.g3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.i();
    // Inline function 'kotlin.js.asDynamic' call
    $this.k_1.length = $this.i() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.q2(index, $this.i());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_4.p2(index, $this.i());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.k_1 = array;
    this.l_1 = false;
  }
  protoOf(ArrayList).i = function () {
    return this.k_1.length;
  };
  protoOf(ArrayList).o = function (index) {
    return this.k_1[rangeCheck(this, index)];
  };
  protoOf(ArrayList).c2 = function (index, element) {
    this.d2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.k_1[index];
    this.k_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).n = function (element) {
    this.d2();
    // Inline function 'kotlin.js.asDynamic' call
    this.k_1.push(element);
    this.i2_1 = this.i2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).o2 = function (index, element) {
    this.d2();
    // Inline function 'kotlin.js.asDynamic' call
    this.k_1.splice(insertionRangeCheck(this, index), 0, element);
    this.i2_1 = this.i2_1 + 1 | 0;
  };
  protoOf(ArrayList).m = function (elements) {
    this.d2();
    if (elements.p())
      return false;
    var offset = increaseLength(this, elements.i());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.k_1[offset + index_0 | 0] = item;
    }
    this.i2_1 = this.i2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).j2 = function (index) {
    this.d2();
    rangeCheck(this, index);
    this.i2_1 = this.i2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_0(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.k_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.k_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).h3 = function () {
    this.d2();
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.k_1 = [];
    this.i2_1 = this.i2_1 + 1 | 0;
  };
  protoOf(ArrayList).r2 = function (element) {
    return indexOf(this.k_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.k_1);
  };
  protoOf(ArrayList).i3 = function () {
    return [].slice.call(this.k_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.i3();
  };
  protoOf(ArrayList).d2 = function () {
    if (this.l_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  var _stableSortingIsSupported;
  function sortArrayWith(array, comparator) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArrayWith$lambda(comparator);
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), comparator);
    }
  }
  function sortArray(array) {
    if (getStableSortingIsSupported()) {
      var comparison = sortArray$lambda;
      // Inline function 'kotlin.js.asDynamic' call
      array.sort(comparison);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      mergeSort(array, 0, get_lastIndex(array), naturalOrder());
    }
  }
  function getStableSortingIsSupported() {
    var tmp0_safe_receiver = _stableSortingIsSupported;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      return tmp0_safe_receiver;
    }
    _stableSortingIsSupported = false;
    // Inline function 'kotlin.js.unsafeCast' call
    var array = [];
    var inductionVariable = 0;
    if (inductionVariable < 600)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        array.push(index);
      }
       while (inductionVariable < 600);
    var comparison = getStableSortingIsSupported$lambda;
    // Inline function 'kotlin.js.asDynamic' call
    array.sort(comparison);
    var inductionVariable_0 = 1;
    var last = array.length;
    if (inductionVariable_0 < last)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = array[index_0 - 1 | 0];
        var b = array[index_0];
        if ((a & 3) === (b & 3) && a >= b)
          return false;
      }
       while (inductionVariable_0 < last);
    _stableSortingIsSupported = true;
    return true;
  }
  function mergeSort(array, start, endInclusive, comparator) {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = array.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var buffer = Array(size);
    var result = mergeSort_0(array, buffer, start, endInclusive, comparator);
    if (!(result === array)) {
      var inductionVariable = start;
      if (inductionVariable <= endInclusive)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          array[i] = result[i];
        }
         while (!(i === endInclusive));
    }
  }
  function mergeSort_0(array, buffer, start, end, comparator) {
    if (start === end) {
      return array;
    }
    var median = (start + end | 0) / 2 | 0;
    var left = mergeSort_0(array, buffer, start, median, comparator);
    var right = mergeSort_0(array, buffer, median + 1 | 0, end, comparator);
    var target = left === buffer ? array : buffer;
    var leftIndex = start;
    var rightIndex = median + 1 | 0;
    var inductionVariable = start;
    if (inductionVariable <= end)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (leftIndex <= median && rightIndex <= end) {
          var leftValue = left[leftIndex];
          var rightValue = right[rightIndex];
          if (comparator.compare(leftValue, rightValue) <= 0) {
            target[i] = leftValue;
            leftIndex = leftIndex + 1 | 0;
          } else {
            target[i] = rightValue;
            rightIndex = rightIndex + 1 | 0;
          }
        } else if (leftIndex <= median) {
          target[i] = left[leftIndex];
          leftIndex = leftIndex + 1 | 0;
        } else {
          target[i] = right[rightIndex];
          rightIndex = rightIndex + 1 | 0;
        }
      }
       while (!(i === end));
    return target;
  }
  function sortArrayWith$lambda($comparator) {
    return function (a, b) {
      return $comparator.compare(a, b);
    };
  }
  function sortArray$lambda(a, b) {
    return compareTo(a, b);
  }
  function getStableSortingIsSupported$lambda(a, b) {
    return (a & 3) - (b & 3) | 0;
  }
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.n3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  function HashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$_0(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashMap_init_$Init$_2(initialCapacity, $this) {
    HashMap_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  protoOf(HashMap).h3 = function () {
    this.n3_1.h3();
  };
  protoOf(HashMap).k1 = function (key) {
    return this.n3_1.p3(key);
  };
  protoOf(HashMap).l1 = function (value) {
    return this.n3_1.l1(value);
  };
  protoOf(HashMap).y2 = function () {
    return new HashMapValues(this.n3_1);
  };
  protoOf(HashMap).n1 = function () {
    var tmp0_elvis_lhs = this.o3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.n3_1);
      this.o3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).m1 = function (key) {
    return this.n3_1.m1(key);
  };
  protoOf(HashMap).a3 = function (key, value) {
    return this.n3_1.a3(key, value);
  };
  protoOf(HashMap).i = function () {
    return this.n3_1.i();
  };
  function HashMap() {
    this.o3_1 = null;
  }
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.q3_1 = backing;
  }
  protoOf(HashMapValues).i = function () {
    return this.q3_1.i();
  };
  protoOf(HashMapValues).p = function () {
    return this.q3_1.i() === 0;
  };
  protoOf(HashMapValues).r3 = function (element) {
    return this.q3_1.l1(element);
  };
  protoOf(HashMapValues).f1 = function (element) {
    if (!true)
      return false;
    return this.r3(element);
  };
  protoOf(HashMapValues).s3 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).n = function (element) {
    return this.s3(element);
  };
  protoOf(HashMapValues).t3 = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).m = function (elements) {
    return this.t3(elements);
  };
  protoOf(HashMapValues).f = function () {
    return this.q3_1.u3();
  };
  protoOf(HashMapValues).d2 = function () {
    return this.q3_1.v3();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).f = function () {
    return this.x3_1.y3();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.x3_1 = backing;
  }
  protoOf(HashMapEntrySetBase).i = function () {
    return this.x3_1.i();
  };
  protoOf(HashMapEntrySetBase).p = function () {
    return this.x3_1.i() === 0;
  };
  protoOf(HashMapEntrySetBase).z3 = function (element) {
    return this.x3_1.b4(element);
  };
  protoOf(HashMapEntrySetBase).f1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.z3((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).a4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).n = function (element) {
    return this.a4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).m = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).g1 = function (elements) {
    return this.x3_1.c4(elements);
  };
  protoOf(HashMapEntrySetBase).d2 = function () {
    return this.x3_1.v3();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.d4_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).g = function () {
    return this.d4_1.g();
  };
  protoOf(HashMapValuesDefault$iterator$1).h = function () {
    return this.d4_1.h().j1();
  };
  protoOf(HashMapValuesDefault$iterator$1).h2 = function () {
    return this.d4_1.h2();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.e4_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).s3 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).n = function (element) {
    return this.s3(element);
  };
  protoOf(HashMapValuesDefault).r3 = function (element) {
    return this.e4_1.l1(element);
  };
  protoOf(HashMapValuesDefault).f1 = function (element) {
    if (!true)
      return false;
    return this.r3(element);
  };
  protoOf(HashMapValuesDefault).f = function () {
    var entryIterator = this.e4_1.n1().f();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).i = function () {
    return this.e4_1.i();
  };
  protoOf(HashMapValuesDefault).d2 = function () {
    return this.e4_1.d2();
  };
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.p4_1.m4_1 === $this.r4_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.f4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.i4_1.length;
  }
  function registerModification($this) {
    $this.m4_1 = $this.m4_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.k4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.k4_1 | 0;
    var gaps = $this.k4_1 - $this.i() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_4.s4(_get_capacity__a9k9f3($this), minCapacity);
      $this.f4_1 = copyOfUninitializedElements($this.f4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.g4_1;
      tmp.g4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.h4_1 = copyOf($this.h4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.g4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.g4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.l4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.g4_1;
    while (i < $this.k4_1) {
      var hash = $this.h4_1[i];
      if (hash >= 0) {
        $this.f4_1[j] = $this.f4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.h4_1[j] = hash;
          $this.i4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.f4_1, j, $this.k4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.k4_1);
    }
    $this.k4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.k4_1 > $this.n4_1) {
      compact($this, false);
    }
    $this.i4_1 = new Int32Array(newHashSize);
    $this.l4_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.k4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.f4_1[i]);
    var probesLeft = $this.j4_1;
    while (true) {
      var index = $this.i4_1[hash_0];
      if (index === 0) {
        $this.i4_1[hash_0] = i + 1 | 0;
        $this.h4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.j4_1;
    while (true) {
      var index = $this.i4_1[hash_0];
      if (index === 0)
        return -1;
      if (equals($this.f4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.k4_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.h4_1[i] >= 0 && equals(ensureNotNull($this.g4_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.v3();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.j4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.i4_1[hash_0];
        if (index === 0) {
          if ($this.k4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.k4_1;
          $this.k4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.f4_1[putIndex] = key;
          $this.h4_1[putIndex] = hash_0;
          $this.i4_1[hash_0] = putIndex + 1 | 0;
          $this.n4_1 = $this.n4_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.j4_1)
            $this.j4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.f4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.f4_1, index);
    var tmp0_safe_receiver = $this.g4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.h4_1[index]);
    $this.h4_1[index] = -1;
    $this.n4_1 = $this.n4_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      var index = $this.i4_1[hash_0];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.j4_1) {
        $this.i4_1[hole] = 0;
        return Unit_instance;
      }
      if (index === 0) {
        $this.i4_1[hole] = 0;
        return Unit_instance;
      }
      var otherHash = hash($this, $this.f4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.i4_1[hole] = index;
        $this.h4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
  }
  function contentEquals($this, other) {
    return $this.n4_1 === other.i() && $this.c4(other.n1());
  }
  function Companion_3() {
    this.t4_1 = -1640531527;
    this.u4_1 = 8;
    this.v4_1 = 2;
    this.w4_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.x4_1 = map;
    this.y4_1 = 0;
    this.z4_1 = -1;
    this.a5_1 = this.x4_1.m4_1;
    this.b5();
  }
  protoOf(Itr).b5 = function () {
    while (this.y4_1 < this.x4_1.k4_1 && this.x4_1.h4_1[this.y4_1] < 0) {
      this.y4_1 = this.y4_1 + 1 | 0;
    }
  };
  protoOf(Itr).g = function () {
    return this.y4_1 < this.x4_1.k4_1;
  };
  protoOf(Itr).h2 = function () {
    this.c5();
    // Inline function 'kotlin.check' call
    if (!!(this.z4_1 === -1)) {
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.x4_1.v3();
    removeEntryAt(this.x4_1, this.z4_1);
    this.z4_1 = -1;
    this.a5_1 = this.x4_1.m4_1;
  };
  protoOf(Itr).c5 = function () {
    if (!(this.x4_1.m4_1 === this.a5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function ValuesItr(map) {
    Itr.call(this, map);
  }
  protoOf(ValuesItr).h = function () {
    this.c5();
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var result = ensureNotNull(this.x4_1.g4_1)[this.z4_1];
    this.b5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).h = function () {
    this.c5();
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var result = new EntryRef(this.x4_1, this.z4_1);
    this.b5();
    return result;
  };
  protoOf(EntriesItr).l5 = function () {
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.x4_1.f4_1[this.z4_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.x4_1.g4_1)[this.z4_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.b5();
    return result;
  };
  protoOf(EntriesItr).m5 = function (sb) {
    if (this.y4_1 >= this.x4_1.k4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.y4_1;
    this.y4_1 = _unary__edvuaz + 1 | 0;
    tmp.z4_1 = _unary__edvuaz;
    var key = this.x4_1.f4_1[this.z4_1];
    if (equals(key, this.x4_1))
      sb.p5('(this Map)');
    else
      sb.o5(key);
    sb.q5(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.x4_1.g4_1)[this.z4_1];
    if (equals(value, this.x4_1))
      sb.p5('(this Map)');
    else
      sb.o5(value);
    this.b5();
  };
  function EntryRef(map, index) {
    this.p4_1 = map;
    this.q4_1 = index;
    this.r4_1 = this.p4_1.m4_1;
  }
  protoOf(EntryRef).i1 = function () {
    checkForComodification(this);
    return this.p4_1.f4_1[this.q4_1];
  };
  protoOf(EntryRef).j1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.p4_1.g4_1)[this.q4_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.i1(), this.i1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.j1(), this.j1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.i1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.j1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.i1()) + '=' + toString_0(this.j1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.f4_1 = keysArray;
    this.g4_1 = valuesArray;
    this.h4_1 = presenceArray;
    this.i4_1 = hashArray;
    this.j4_1 = maxProbeDistance;
    this.k4_1 = length;
    this.l4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.m4_1 = 0;
    this.n4_1 = 0;
    this.o4_1 = false;
  }
  protoOf(InternalHashMap).i = function () {
    return this.n4_1;
  };
  protoOf(InternalHashMap).l1 = function (value) {
    return findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).m1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.g4_1)[index];
  };
  protoOf(InternalHashMap).p3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).a3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).h3 = function () {
    this.v3();
    var inductionVariable = 0;
    var last = this.k4_1 - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var hash = this.h4_1[i];
        if (hash >= 0) {
          this.i4_1[hash] = 0;
          this.h4_1[i] = -1;
        }
      }
       while (!(i === last));
    resetRange(this.f4_1, 0, this.k4_1);
    var tmp0_safe_receiver = this.g4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetRange(tmp0_safe_receiver, 0, this.k4_1);
    }
    this.n4_1 = 0;
    this.k4_1 = 0;
    registerModification(this);
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.y3();
    while (it.g()) {
      result = result + it.l5() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.n4_1, 3) | 0);
    sb.p5('{');
    var i = 0;
    var it = this.y3();
    while (it.g()) {
      if (i > 0) {
        sb.p5(', ');
      }
      it.m5(sb);
      i = i + 1 | 0;
    }
    sb.p5('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).v3 = function () {
    if (this.o4_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).b4 = function (entry) {
    var index = findKey(this, entry.i1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.g4_1)[index], entry.j1());
  };
  protoOf(InternalHashMap).r5 = function (entry) {
    return this.b4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).u3 = function () {
    return new ValuesItr(this);
  };
  protoOf(InternalHashMap).y3 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashMap_init_$Init$($this) {
    HashMap_init_$Init$_0($this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$() {
    return LinkedHashMap_init_$Init$(objectCreate(protoOf(LinkedHashMap)));
  }
  function LinkedHashMap_init_$Init$_0(initialCapacity, $this) {
    HashMap_init_$Init$_2(initialCapacity, $this);
    LinkedHashMap.call($this);
    return $this;
  }
  function LinkedHashMap_init_$Create$_0(initialCapacity) {
    return LinkedHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(LinkedHashMap)));
  }
  protoOf(LinkedHashMap).d2 = function () {
    return this.n3_1.v3();
  };
  function LinkedHashMap() {
  }
  function RandomAccess() {
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function round(x) {
    if (!(x % 0.5 === 0.0)) {
      return Math.round(x);
    }
    // Inline function 'kotlin.math.floor' call
    var floor = Math.floor(x);
    var tmp;
    if (floor % 2 === 0.0) {
      tmp = floor;
    } else {
      // Inline function 'kotlin.math.ceil' call
      tmp = Math.ceil(x);
    }
    return tmp;
  }
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.a6_1 = jClass;
    this.b6_1 = simpleName;
    this.c6_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).d6 = function () {
    return this.a6_1;
  };
  protoOf(PrimitiveKClassImpl).e6 = function () {
    return this.b6_1;
  };
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.d6(), other.d6()) && this.e6() == other.e6());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.e6();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.e6();
  };
  function NothingKClassImpl() {
  }
  function KProperty0() {
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.n5_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.n5_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.n5_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring(this.n5_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).q5 = function (value) {
    this.n5_1 = this.n5_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).e = function (value) {
    this.n5_1 = this.n5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).o5 = function (value) {
    this.n5_1 = this.n5_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).p5 = function (value) {
    var tmp = this;
    var tmp_0 = this.n5_1;
    tmp.n5_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.n5_1;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.f6_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).g6 = function (a, b) {
    return this.f6_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.g6(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).y1 = function () {
    return this.f6_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.y1(), other.y1());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.y1());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_0(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function startsWith(_this__u8e3s4, prefix, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (!ignoreCase) {
      // Inline function 'kotlin.text.nativeStartsWith' call
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.startsWith(prefix, 0);
    } else
      return regionMatches(_this__u8e3s4, 0, prefix, 0, prefix.length, ignoreCase);
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).f1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var element_0 = _iterator__ex2g4s.h();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).g1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.f1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).p = function () {
    return this.i() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function SubList_0(list, fromIndex, toIndex) {
    AbstractList.call(this);
    this.h6_1 = list;
    this.i6_1 = fromIndex;
    this.j6_1 = 0;
    Companion_instance_4.a2(this.i6_1, toIndex, this.h6_1.i());
    this.j6_1 = toIndex - this.i6_1 | 0;
  }
  protoOf(SubList_0).o = function (index) {
    Companion_instance_4.q2(index, this.j6_1);
    return this.h6_1.o(this.i6_1 + index | 0);
  };
  protoOf(SubList_0).i = function () {
    return this.j6_1;
  };
  protoOf(SubList_0).h1 = function (fromIndex, toIndex) {
    Companion_instance_4.a2(fromIndex, toIndex, this.j6_1);
    return new SubList_0(this.h6_1, this.i6_1 + fromIndex | 0, this.i6_1 + toIndex | 0);
  };
  function IteratorImpl_0($outer) {
    this.l6_1 = $outer;
    this.k6_1 = 0;
  }
  protoOf(IteratorImpl_0).g = function () {
    return this.k6_1 < this.l6_1.i();
  };
  protoOf(IteratorImpl_0).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.k6_1;
    this.k6_1 = _unary__edvuaz + 1 | 0;
    return this.l6_1.o(_unary__edvuaz);
  };
  function Companion_4() {
    this.z1_1 = 2147483639;
  }
  protoOf(Companion_4).q2 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).p2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_4).a2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_4).s4 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_4).t2 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var e = _iterator__ex2g4s.h();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_4).s2 = function (c, other) {
    if (!(c.i() === other.i()))
      return false;
    var otherIterator = other.f();
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var elem = _iterator__ex2g4s.h();
      var elemOther = otherIterator.h();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    return Companion_instance_4;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).f = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).h1 = function (fromIndex, toIndex) {
    return new SubList_0(this, fromIndex, toIndex);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_4.s2(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_4.t2(this);
  };
  function toString_2($this, entry) {
    return toString_3($this, entry.i1()) + '=' + toString_3($this, entry.j1());
  }
  function toString_3($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.n1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (equals(element.i1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function Companion_5() {
  }
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_2(this$0, it);
    };
  }
  function AbstractMap() {
    this.b3_1 = null;
    this.c3_1 = null;
  }
  protoOf(AbstractMap).k1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).l1 = function (value) {
    var tmp0 = this.n1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (equals(element.j1(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).d3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.i1();
    var value = entry.j1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).m1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).k1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.i() === other.i()))
      return false;
    var tmp0 = other.n1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.d3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).m1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.j1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.n1());
  };
  protoOf(AbstractMap).i = function () {
    return this.n1().i();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.n1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_6() {
  }
  protoOf(Companion_6).f3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_6).e3 = function (c, other) {
    if (!(c.i() === other.i()))
      return false;
    return c.g1(other);
  };
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.i() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.p()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.i();
    var destination = Array(size);
    var iterator = collection.f();
    var index = 0;
    while (iterator.g()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.h();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.m6_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.p();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).i = function () {
    return 0;
  };
  protoOf(EmptyList).p = function () {
    return true;
  };
  protoOf(EmptyList).o = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).f = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).h1 = function (fromIndex, toIndex) {
    if (fromIndex === 0 && toIndex === 0)
      return this;
    throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex);
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).g = function () {
    return false;
  };
  protoOf(EmptyIterator).h = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function get_indices(_this__u8e3s4) {
    return numberRangeToNumber(0, _this__u8e3s4.i() - 1 | 0);
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.i()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.o(0));
      default:
        return _this__u8e3s4;
    }
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.i();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.n6(key);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.getOrElseIfMissing' call
      var value = _this__u8e3s4.m1(key);
      if (value == null && !_this__u8e3s4.k1(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = value;
        break $l$block_0;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function removeAll(_this__u8e3s4, predicate) {
    return filterInPlace(_this__u8e3s4, predicate, true);
  }
  function filterInPlace(_this__u8e3s4, predicate, predicateResultToRemove) {
    if (!isInterface(_this__u8e3s4, RandomAccess)) {
      return filterInPlace_0(isInterface(_this__u8e3s4, MutableIterable) ? _this__u8e3s4 : THROW_CCE(), predicate, predicateResultToRemove);
    }
    var writeIndex = 0;
    var inductionVariable = 0;
    var last = get_lastIndex_0(_this__u8e3s4);
    if (inductionVariable <= last)
      $l$loop: do {
        var readIndex = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var element = _this__u8e3s4.o(readIndex);
        if (predicate(element) === predicateResultToRemove)
          continue $l$loop;
        if (!(writeIndex === readIndex)) {
          _this__u8e3s4.c2(writeIndex, element);
        }
        writeIndex = writeIndex + 1 | 0;
      }
       while (!(readIndex === last));
    if (writeIndex < _this__u8e3s4.i()) {
      var inductionVariable_0 = get_lastIndex_0(_this__u8e3s4);
      var last_0 = writeIndex;
      if (last_0 <= inductionVariable_0)
        do {
          var removeIndex = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + -1 | 0;
          _this__u8e3s4.j2(removeIndex);
        }
         while (!(removeIndex === last_0));
      return true;
    } else {
      return false;
    }
  }
  function filterInPlace_0(_this__u8e3s4, predicate, predicateResultToRemove) {
    var result = false;
    // Inline function 'kotlin.with' call
    var $this$with = _this__u8e3s4.f();
    while ($this$with.g())
      if (predicate($this$with.h()) === predicateResultToRemove) {
        $this$with.h2();
        result = true;
      }
    return result;
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.m(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (_this__u8e3s4.n(item))
          result = true;
      }
      return result;
    }
  }
  function IntIterator() {
  }
  protoOf(IntIterator).h = function () {
    return this.o6();
  };
  function naturalOrder() {
    var tmp = NaturalOrderComparator_instance;
    return isInterface(tmp, Comparator) ? tmp : THROW_CCE();
  }
  function NaturalOrderComparator() {
  }
  protoOf(NaturalOrderComparator).p6 = function (a, b) {
    return compareTo(a, b);
  };
  protoOf(NaturalOrderComparator).compare = function (a, b) {
    var tmp = (!(a == null) ? isComparable(a) : false) ? a : THROW_CCE();
    return this.p6(tmp, (!(b == null) ? isComparable(b) : false) ? b : THROW_CCE());
  };
  var NaturalOrderComparator_instance;
  function NaturalOrderComparator_getInstance() {
    return NaturalOrderComparator_instance;
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.q6_1 = entries;
  }
  protoOf(EnumEntriesList).i = function () {
    return this.q6_1.length;
  };
  protoOf(EnumEntriesList).o = function (index) {
    Companion_instance_4.q2(index, this.q6_1.length);
    return this.q6_1[index];
  };
  protoOf(EnumEntriesList).r6 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.q6_1, element.p1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).f1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.r6(element instanceof Enum ? element : THROW_CCE());
  };
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Companion_7() {
    Companion_instance_7 = this;
    this.q_1 = new IntRange(1, 0);
  }
  var Companion_instance_7;
  function Companion_getInstance_7() {
    if (Companion_instance_7 == null) {
      Companion_instance_8;
      new Companion_7();
    }
    return Companion_instance_7;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_7();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).v6 = function () {
    return this.w6_1;
  };
  protoOf(IntRange).z6 = function () {
    return this.x6_1;
  };
  protoOf(IntRange).p = function () {
    return this.w6_1 > this.x6_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.p() && other.p() || (this.w6_1 === other.w6_1 && this.x6_1 === other.x6_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.p() ? -1 : imul(31, this.w6_1) + this.x6_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.w6_1 + '..' + this.x6_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.a7_1 = step;
    this.b7_1 = last;
    this.c7_1 = this.a7_1 > 0 ? first <= last : first >= last;
    this.d7_1 = this.c7_1 ? first : this.b7_1;
  }
  protoOf(IntProgressionIterator).g = function () {
    return this.c7_1;
  };
  protoOf(IntProgressionIterator).o6 = function () {
    var value = this.d7_1;
    if (value === this.b7_1) {
      if (!this.c7_1)
        throw NoSuchElementException_init_$Create$();
      this.c7_1 = false;
    } else {
      this.d7_1 = this.d7_1 + this.a7_1 | 0;
    }
    return value;
  };
  function Companion_8() {
  }
  protoOf(Companion_8).r = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_8;
  function Companion_getInstance_8() {
    return Companion_instance_8;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.w6_1 = start;
    this.x6_1 = getProgressionLastElement(start, endInclusive, step);
    this.y6_1 = step;
  }
  protoOf(IntProgression).f = function () {
    return new IntProgressionIterator(this.w6_1, this.x6_1, this.y6_1);
  };
  protoOf(IntProgression).p = function () {
    return this.y6_1 > 0 ? this.w6_1 > this.x6_1 : this.w6_1 < this.x6_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.p() && other.p() || (this.w6_1 === other.w6_1 && this.x6_1 === other.x6_1 && this.y6_1 === other.y6_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.p() ? -1 : imul(31, imul(31, this.w6_1) + this.x6_1 | 0) + this.y6_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.y6_1 > 0 ? '' + this.w6_1 + '..' + this.x6_1 + ' step ' + this.y6_1 : '' + this.w6_1 + ' downTo ' + this.x6_1 + ' step ' + (-this.y6_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.e(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.e(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.q5(element.t_1);
        else {
          _this__u8e3s4.e(toString_1(element));
        }
      }
    }
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function digitToIntOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = digitOf(_this__u8e3s4, 10);
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function toLongOrNull(_this__u8e3s4) {
    return toLongOrNull_0(_this__u8e3s4, 10);
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function toLongOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = new Long(0, -2147483648);
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = new Long(1, -2147483648);
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = new Long(1, -2147483648);
    }
    // Inline function 'kotlin.Long.div' call
    var this_0 = new Long(1, -2147483648);
    var limitForMaxRadix = divide(this_0, fromInt(36));
    var limitBeforeMul = limitForMaxRadix;
    var result = new Long(0, 0);
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (compare(result, limitBeforeMul) < 0) {
          if (equalsLong(limitBeforeMul, limitForMaxRadix)) {
            // Inline function 'kotlin.Long.div' call
            var this_1 = limit;
            limitBeforeMul = divide(this_1, fromInt(radix));
            if (compare(result, limitBeforeMul) < 0) {
              return null;
            }
          } else {
            return null;
          }
        }
        // Inline function 'kotlin.Long.times' call
        var this_2 = result;
        result = multiply(this_2, fromInt(radix));
        var tmp = result;
        // Inline function 'kotlin.Long.plus' call
        var this_3 = limit;
        var tmp$ret$3 = add(this_3, fromInt(digit));
        if (compare(tmp, tmp$ret$3) < 0)
          return null;
        // Inline function 'kotlin.Long.minus' call
        var this_4 = result;
        result = subtract(this_4, fromInt(digit));
      }
       while (inductionVariable < length);
    return isNegative ? result : negate(result);
  }
  function substringBefore(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = indexOf_1(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, 0, index);
  }
  function substringAfterLast(_this__u8e3s4, delimiter, missingDelimiterValue) {
    missingDelimiterValue = missingDelimiterValue === VOID ? _this__u8e3s4 : missingDelimiterValue;
    var index = lastIndexOf(_this__u8e3s4, delimiter);
    return index === -1 ? missingDelimiterValue : substring(_this__u8e3s4, index + 1 | 0, _this__u8e3s4.length);
  }
  function indexOf_1(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function lastIndexOf(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = lastIndexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.lastIndexOf(str, startIndex);
    }
    return tmp;
  }
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_1(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function lastIndexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? get_lastIndex_1(_this__u8e3s4) : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      // Inline function 'kotlin.text.nativeLastIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.lastIndexOf(str, startIndex);
    }
    var inductionVariable = coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4));
    if (0 <= inductionVariable)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + -1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last = chars.length;
          while (inductionVariable_0 < last) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (0 <= inductionVariable);
    return -1;
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = substring_1(_this__u8e3s4, item);
      destination.n(tmp$ret$2);
    }
    return destination;
  }
  function trim(_this__u8e3s4, chars) {
    // Inline function 'kotlin.text.trim' call
    // Inline function 'kotlin.text.trim' call
    var this_0 = isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE();
    var startIndex = 0;
    var endIndex = charSequenceLength(this_0) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var it = charSequenceGet(this_0, index);
      var match = contains(chars, it);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    var tmp$ret$1 = charSequenceSubSequence(this_0, startIndex, endIndex + 1 | 0);
    return toString_1(tmp$ret$1);
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.n(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.i() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_2(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.n(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.v6(), range.z6() + 1 | 0));
  }
  function trim_0(_this__u8e3s4) {
    // Inline function 'kotlin.text.trim' call
    var startIndex = 0;
    var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var p0 = charSequenceGet(_this__u8e3s4, index);
      var match = isWhitespace(p0);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function indexOf_2(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_3(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function calcNext($this) {
    if ($this.g7_1 < 0) {
      $this.e7_1 = 0;
      $this.h7_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.j7_1.m7_1 > 0) {
        $this.i7_1 = $this.i7_1 + 1 | 0;
        tmp_0 = $this.i7_1 >= $this.j7_1.m7_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.g7_1 > charSequenceLength($this.j7_1.k7_1);
      }
      if (tmp) {
        $this.h7_1 = numberRangeToNumber($this.f7_1, get_lastIndex_1($this.j7_1.k7_1));
        $this.g7_1 = -1;
      } else {
        var match = $this.j7_1.n7_1($this.j7_1.k7_1, $this.g7_1);
        if (match == null) {
          $this.h7_1 = numberRangeToNumber($this.f7_1, get_lastIndex_1($this.j7_1.k7_1));
          $this.g7_1 = -1;
        } else {
          var index = match.q7();
          var length = match.r7();
          $this.h7_1 = until($this.f7_1, index);
          $this.f7_1 = index + length | 0;
          $this.g7_1 = $this.f7_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.e7_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.j7_1 = this$0;
    this.e7_1 = -1;
    this.f7_1 = coerceIn(this$0.l7_1, 0, charSequenceLength(this$0.k7_1));
    this.g7_1 = this.f7_1;
    this.h7_1 = null;
    this.i7_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).h = function () {
    if (this.e7_1 === -1) {
      calcNext(this);
    }
    if (this.e7_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var tmp = this.h7_1;
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.h7_1 = null;
    this.e7_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).g = function () {
    if (this.e7_1 === -1) {
      calcNext(this);
    }
    return this.e7_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.k7_1 = input;
    this.l7_1 = startIndex;
    this.m7_1 = limit;
    this.n7_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).f = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function indexOf_3(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.w6_1;
      var last_0 = indices.x6_1;
      var step = indices.y6_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.w6_1;
      var last_1 = indices.x6_1;
      var step_0 = indices.y6_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      // Inline function 'kotlin.let' call
      var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
      return it < 0 ? null : to(it, 1);
    };
  }
  function UnsafeLazyImpl(initializer) {
    this.s7_1 = initializer;
    this.t7_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).j1 = function () {
    if (this.t7_1 === UNINITIALIZED_VALUE_instance) {
      this.t7_1 = ensureNotNull(this.s7_1)();
      this.s7_1 = null;
    }
    return this.t7_1;
  };
  protoOf(UnsafeLazyImpl).u7 = function () {
    return !(this.t7_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.u7() ? toString_0(this.j1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.o7_1 = first;
    this.p7_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.o7_1) + ', ' + toString_0(this.p7_1) + ')';
  };
  protoOf(Pair).q7 = function () {
    return this.o7_1;
  };
  protoOf(Pair).r7 = function () {
    return this.p7_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.o7_1 == null ? 0 : hashCode_0(this.o7_1);
    result = imul(result, 31) + (this.p7_1 == null ? 0 : hashCode_0(this.p7_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.o7_1, other.o7_1))
      return false;
    if (!equals(this.p7_1, other.p7_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function _UInt___init__impl__l7qpdl(data) {
    return data;
  }
  function _UInt___get_data__impl__f0vqqw($this) {
    return $this;
  }
  function toString_4(_this__u8e3s4, radix) {
    // Inline function 'kotlin.UInt.toInt' call
    var tmp0 = _UInt___get_data__impl__f0vqqw(_this__u8e3s4);
    // Inline function 'kotlin.uintToString' call
    var base = checkRadix(radix);
    // Inline function 'kotlin.uintToDouble' call
    return (tmp0 >>> 0).toString(base);
  }
  function Hud(phase, world, number, day, coins, hints, drops, canBack, backing, waiting, guiding, coach, offer, mark, best, reward, tripled, turned, limit, seeds, full, out, stake, tough, magnets, slows, magnet, slow) {
    phase = phase === VOID ? Phase_HOME_getInstance() : phase;
    world = world === VOID ? 0 : world;
    number = number === VOID ? 1 : number;
    day = day === VOID ? 0 : day;
    coins = coins === VOID ? 0 : coins;
    hints = hints === VOID ? 0 : hints;
    drops = drops === VOID ? 0 : drops;
    canBack = canBack === VOID ? false : canBack;
    backing = backing === VOID ? false : backing;
    waiting = waiting === VOID ? false : waiting;
    guiding = guiding === VOID ? false : guiding;
    coach = coach === VOID ? Coach_NONE_getInstance() : coach;
    offer = offer === VOID ? null : offer;
    mark = mark === VOID ? 0 : mark;
    best = best === VOID ? 0 : best;
    reward = reward === VOID ? 0 : reward;
    tripled = tripled === VOID ? false : tripled;
    turned = turned === VOID ? false : turned;
    limit = limit === VOID ? false : limit;
    seeds = seeds === VOID ? 0 : seeds;
    full = full === VOID ? 5 : full;
    out = out === VOID ? false : out;
    stake = stake === VOID ? false : stake;
    tough = tough === VOID ? 0 : tough;
    magnets = magnets === VOID ? 0 : magnets;
    slows = slows === VOID ? 0 : slows;
    magnet = magnet === VOID ? false : magnet;
    slow = slow === VOID ? false : slow;
    this.v7_1 = phase;
    this.w7_1 = world;
    this.x7_1 = number;
    this.y7_1 = day;
    this.z7_1 = coins;
    this.a8_1 = hints;
    this.b8_1 = drops;
    this.c8_1 = canBack;
    this.d8_1 = backing;
    this.e8_1 = waiting;
    this.f8_1 = guiding;
    this.g8_1 = coach;
    this.h8_1 = offer;
    this.i8_1 = mark;
    this.j8_1 = best;
    this.k8_1 = reward;
    this.l8_1 = tripled;
    this.m8_1 = turned;
    this.n8_1 = limit;
    this.o8_1 = seeds;
    this.p8_1 = full;
    this.q8_1 = out;
    this.r8_1 = stake;
    this.s8_1 = tough;
    this.t8_1 = magnets;
    this.u8_1 = slows;
    this.v8_1 = magnet;
    this.w8_1 = slow;
  }
  protoOf(Hud).toString = function () {
    return 'Hud(phase=' + this.v7_1.toString() + ', world=' + this.w7_1 + ', number=' + this.x7_1 + ', day=' + this.y7_1 + ', coins=' + this.z7_1 + ', hints=' + this.a8_1 + ', drops=' + this.b8_1 + ', canBack=' + this.c8_1 + ', backing=' + this.d8_1 + ', waiting=' + this.e8_1 + ', guiding=' + this.f8_1 + ', coach=' + this.g8_1.toString() + ', offer=' + toString_0(this.h8_1) + ', mark=' + this.i8_1 + ', best=' + this.j8_1 + ', reward=' + this.k8_1 + ', tripled=' + this.l8_1 + ', turned=' + this.m8_1 + ', limit=' + this.n8_1 + ', seeds=' + this.o8_1 + ', full=' + this.p8_1 + ', out=' + this.q8_1 + ', stake=' + this.r8_1 + ', tough=' + this.s8_1 + ', magnets=' + this.t8_1 + ', slows=' + this.u8_1 + ', magnet=' + this.v8_1 + ', slow=' + this.w8_1 + ')';
  };
  protoOf(Hud).hashCode = function () {
    var result = this.v7_1.hashCode();
    result = imul(result, 31) + this.w7_1 | 0;
    result = imul(result, 31) + this.x7_1 | 0;
    result = imul(result, 31) + this.y7_1 | 0;
    result = imul(result, 31) + this.z7_1 | 0;
    result = imul(result, 31) + this.a8_1 | 0;
    result = imul(result, 31) + this.b8_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.c8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.d8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.e8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.f8_1) | 0;
    result = imul(result, 31) + this.g8_1.hashCode() | 0;
    result = imul(result, 31) + (this.h8_1 == null ? 0 : this.h8_1.hashCode()) | 0;
    result = imul(result, 31) + this.i8_1 | 0;
    result = imul(result, 31) + this.j8_1 | 0;
    result = imul(result, 31) + this.k8_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.l8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.m8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.n8_1) | 0;
    result = imul(result, 31) + this.o8_1 | 0;
    result = imul(result, 31) + this.p8_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.q8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.r8_1) | 0;
    result = imul(result, 31) + this.s8_1 | 0;
    result = imul(result, 31) + this.t8_1 | 0;
    result = imul(result, 31) + this.u8_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.v8_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.w8_1) | 0;
    return result;
  };
  protoOf(Hud).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Hud))
      return false;
    if (!this.v7_1.equals(other.v7_1))
      return false;
    if (!(this.w7_1 === other.w7_1))
      return false;
    if (!(this.x7_1 === other.x7_1))
      return false;
    if (!(this.y7_1 === other.y7_1))
      return false;
    if (!(this.z7_1 === other.z7_1))
      return false;
    if (!(this.a8_1 === other.a8_1))
      return false;
    if (!(this.b8_1 === other.b8_1))
      return false;
    if (!(this.c8_1 === other.c8_1))
      return false;
    if (!(this.d8_1 === other.d8_1))
      return false;
    if (!(this.e8_1 === other.e8_1))
      return false;
    if (!(this.f8_1 === other.f8_1))
      return false;
    if (!this.g8_1.equals(other.g8_1))
      return false;
    if (!equals(this.h8_1, other.h8_1))
      return false;
    if (!(this.i8_1 === other.i8_1))
      return false;
    if (!(this.j8_1 === other.j8_1))
      return false;
    if (!(this.k8_1 === other.k8_1))
      return false;
    if (!(this.l8_1 === other.l8_1))
      return false;
    if (!(this.m8_1 === other.m8_1))
      return false;
    if (!(this.n8_1 === other.n8_1))
      return false;
    if (!(this.o8_1 === other.o8_1))
      return false;
    if (!(this.p8_1 === other.p8_1))
      return false;
    if (!(this.q8_1 === other.q8_1))
      return false;
    if (!(this.r8_1 === other.r8_1))
      return false;
    if (!(this.s8_1 === other.s8_1))
      return false;
    if (!(this.t8_1 === other.t8_1))
      return false;
    if (!(this.u8_1 === other.u8_1))
      return false;
    if (!(this.v8_1 === other.v8_1))
      return false;
    if (!(this.w8_1 === other.w8_1))
      return false;
    return true;
  };
  function pack($this, n) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.c9_1;
    var value = this_0.m1(n);
    var tmp;
    if (value == null) {
      var answer = Companion_instance_16.x9($this.x8_1('levels/' + n + '.bin'));
      this_0.a3(n, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function _get_key__e6bh8y($this) {
    return $this.e9_1 < 0 ? 'd' + $this.g9_1 : '' + $this.e9_1 + '.' + $this.f9_1;
  }
  function _get_stake__b8zjah($this) {
    return $this.z8_1 && $this.a9_1.z9($this.e9_1, $this.f9_1);
  }
  function begin($this, l, id) {
    var cut = $this.d9_1.equals(Phase_HOME_getInstance());
    $this.d9_1 = Phase_PLAY_getInstance();
    var p = new Play(l, id);
    $this.h9_1 = p;
    $this.i9_1 = 0;
    $this.k9_1 = 0;
    $this.l9_1 = false;
    $this.m9_1 = null;
    $this.q9_1 = false;
    $this.j9_1 = $this.e9_1 < 0 ? $this.a9_1.ba($this.g9_1) : $this.a9_1.aa($this.e9_1, $this.f9_1);
    var tmp = $this;
    var tmp0_elvis_lhs = $this.a9_1.ca(_get_key__e6bh8y($this));
    tmp.o9_1 = tmp0_elvis_lhs == null ? l.ma() : tmp0_elvis_lhs;
    $this.p9_1 = ($this.z8_1 && $this.o9_1 === 0);
    var f = Frame_instance.na(l);
    $this.b9_1.ad(f[0], f[1], f[2], f[3]);
    $this.b9_1.bd(p, $this.e9_1 < 0 ? l.da_1 : $this.e9_1, cut);
    if ($this.r9_1 || ($this.e9_1 === 0 && $this.f9_1 <= 2 && $this.j9_1 === 0)) {
      p.oe(false);
    }
    $this.pe();
  }
  function pay($this) {
    var tmp0_elvis_lhs = $this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (!$this.z8_1 || !$this.d9_1.equals(Phase_PLAY_getInstance()) || !p.sd_1)
      return true;
    if ($this.o9_1 <= 1) {
      $this.p9_1 = true;
      $this.pe();
      return false;
    }
    spend($this);
    return true;
  }
  function spend($this) {
    $this.o9_1 = coerceAtLeast($this.o9_1 - 1 | 0, 0);
    $this.a9_1.qe(_get_key__e6bh8y($this), $this.o9_1);
  }
  function tick($this, dt) {
    var tmp0_elvis_lhs = $this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var inductionVariable = 0;
    var last = p.fd_1.xe_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.y8_1.ye(p.fd_1.re_1[i], p.fd_1.ue_1[i], p.fd_1.ve_1[i]);
      }
       while (inductionVariable < last);
    p.fd_1.xe_1 = 0;
    switch ($this.d9_1.p1_1) {
      case 0:
        $this.s9_1 = $this.s9_1 + dt;
        var tmp_0;
        var tmp_1;
        if (p.hd_1.equals(Phase_PLAY_getInstance_0()) && $this.s9_1 > 7.0) {
          var tmp0 = p.gd_1;
          var tmp$ret$0;
          $l$block_0: {
            // Inline function 'kotlin.collections.any' call
            var tmp_2;
            if (isInterface(tmp0, Collection)) {
              tmp_2 = tmp0.p();
            } else {
              tmp_2 = false;
            }
            if (tmp_2) {
              tmp$ret$0 = false;
              break $l$block_0;
            }
            var _iterator__ex2g4s = tmp0.f();
            while (_iterator__ex2g4s.g()) {
              var element = _iterator__ex2g4s.h();
              if (element.jf_1 < 0) {
                tmp$ret$0 = true;
                break $l$block_0;
              }
            }
            tmp$ret$0 = false;
          }
          tmp_1 = tmp$ret$0;
        } else {
          tmp_1 = false;
        }

        if (tmp_1) {
          // Inline function 'kotlin.math.abs' call
          var x = p.jd_1;
          tmp_0 = Math.abs(x) < 0.1;
        } else {
          tmp_0 = false;
        }

        if (tmp_0) {
          $this.s9_1 = 0.0;
          p.lf(0);
        }

        if (p.hd_1.equals(Phase_WON_getInstance_0()) && p.nd_1 > 4.6 || (p.hd_1.equals(Phase_LOST_getInstance_0()) && p.nd_1 > 0.4)) {
          $this.t9_1 = $this.t9_1 + 1 | 0;
          $this.mf();
        }

        break;
      case 1:
        if ($this.r9_1 && p.ne_1 >= 0) {
          p.lf(p.ne_1);
        }

        if (p.hd_1.equals(Phase_WON_getInstance_0()) && p.nd_1 > 1.75) {
          win($this, p);
        } else if (p.hd_1.equals(Phase_LOST_getInstance_0()) && p.nd_1 > 0.45) {
          if ($this.z8_1 && !$this.p9_1) {
            spend($this);
            $this.p9_1 = $this.o9_1 === 0;
          }
          $this.d9_1 = Phase_LOST_getInstance();
          $this.pe();
        }

        break;
      default:
        break;
    }
    $this.pe();
  }
  function win($this, p) {
    var d = p.ed_1.tf();
    $this.i9_1 = d === 3 && p.pd_1 === 0 && !p.qd_1 && !$this.q9_1 ? 5 : d + 1 | 0;
    var tmp;
    if ($this.j9_1 > 1) {
      // Inline function 'kotlin.comparisons.minOf' call
      var a = $this.j9_1 - 1 | 0;
      tmp = Math.min(a, 3);
    } else {
      tmp = 0;
    }
    var had = tmp;
    $this.k9_1 = (($this.j9_1 === 0 ? $this.e9_1 < 0 ? 50 : get_REWARDS()[coerceIn(p.cd_1.uf(), 0, 2)] : 2) + imul(coerceAtLeast(d - had | 0, 0), 5) | 0) + ($this.i9_1 === 5 && $this.j9_1 < 5 ? 10 : 0) | 0;
    $this.d9_1 = Phase_WON_getInstance();
    $this.p9_1 = false;
    $this.m9_1 = null;
    $this.a9_1.qe(_get_key__e6bh8y($this), null);
    var _receiver__tnumb7 = $this.a9_1;
    _receiver__tnumb7.wf(_receiver__tnumb7.vf() + $this.k9_1 | 0);
    if ($this.e9_1 < 0) {
      $this.a9_1.yf($this.g9_1, $this.i9_1);
    } else {
      $this.a9_1.xf($this.e9_1, $this.f9_1, $this.i9_1);
    }
    $this.pe();
  }
  function _get_coach__iwgmfd($this) {
    var tmp;
    if ($this.j9_1 > 0) {
      tmp = Coach_NONE_getInstance();
    } else if ($this.e9_1 < 0) {
      tmp = Coach_NONE_getInstance();
    } else {
      switch (imul($this.e9_1, 100) + $this.f9_1 | 0) {
        case 1:
          tmp = Coach_CUT_getInstance();
          break;
        case 2:
        case 3:
          tmp = Coach_DROPS_getInstance();
          break;
        case 4:
        case 5:
          tmp = Coach_REWIND_getInstance();
          break;
        case 7:
          tmp = Coach_RING_getInstance();
          break;
        case 14:
          tmp = Coach_PUFF_getInstance();
          break;
        case 101:
          tmp = Coach_THORN_getInstance();
          break;
        case 110:
          tmp = Coach_BELL_getInstance();
          break;
        case 201:
          tmp = Coach_SHROOM_getInstance();
          break;
        case 210:
          tmp = Coach_PLANK_getInstance();
          break;
        case 301:
          tmp = Coach_HOLE_getInstance();
          break;
        case 310:
          tmp = Coach_BUG_getInstance();
          break;
        case 401:
          tmp = Coach_WORM_getInstance();
          break;
        case 410:
          tmp = Coach_WHEEL_getInstance();
          break;
        case 501:
          tmp = Coach_MOON_getInstance();
          break;
        default:
          tmp = Coach_NONE_getInstance();
          break;
      }
    }
    return tmp;
  }
  function Game$tick$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      tick(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 0, 'tick', [p0]);
  }
  function Game(vault, file, mesh, gpu, host, limit) {
    limit = limit === VOID ? true : limit;
    this.x8_1 = file;
    this.y8_1 = host;
    this.z8_1 = limit;
    this.a9_1 = new Save(vault);
    var tmp = this;
    tmp.b9_1 = new Scene(gpu, mesh, Game$tick$ref(this));
    this.zf();
    this.c9_1 = HashMap_init_$Create$();
    this.d9_1 = Phase_HOME_getInstance();
    this.e9_1 = 0;
    this.f9_1 = 1;
    this.g9_1 = 0;
    this.h9_1 = null;
    this.i9_1 = 0;
    this.j9_1 = 0;
    this.k9_1 = 0;
    this.l9_1 = false;
    this.m9_1 = null;
    this.n9_1 = '';
    this.o9_1 = 0;
    this.p9_1 = false;
    this.q9_1 = false;
    this.r9_1 = false;
    this.s9_1 = 0.0;
    this.t9_1 = 0;
    this.u9_1 = 0;
    this.v9_1 = false;
    this.w9_1 = null;
  }
  protoOf(Game).zf = function () {
    this.b9_1.sa_1 = this.a9_1.ag();
    this.b9_1.ta_1 = this.a9_1.bg();
  };
  protoOf(Game).cg = function (world, n) {
    return pack(this, 'world' + world).o(n - 1 | 0);
  };
  protoOf(Game).dg = function (day) {
    var tmp = pack(this, 'daily');
    // Inline function 'kotlin.mod' call
    var r = (day - 20787 | 0) % 364 | 0;
    var tmp$ret$0 = r + (364 & ((r ^ 364) & (r | (-r | 0))) >> 31) | 0;
    return tmp.o(tmp$ret$0);
  };
  protoOf(Game).mf = function () {
    this.d9_1 = Phase_HOME_getInstance();
    this.s9_1 = 0.0;
    this.m9_1 = null;
    this.p9_1 = false;
    var tmp = this;
    var tmp0_safe_receiver = this.a9_1.eg();
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      var w = tmp0_safe_receiver.q7();
      var n = tmp0_safe_receiver.r7();
      tmp_0 = this.cg(w, n).uf();
    }
    var tmp1_elvis_lhs = tmp_0;
    tmp.u9_1 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var x = (this.t9_1 % 2 | 0) === 0 ? 0.0 : 0.001;
    var tmp_1 = listOf(new Thing(Kind_PEG_getInstance(), x, 9.0, VOID, VOID, 2.9));
    var tmp_2 = 0;
    var tmp_3 = new Float64Array(6);
    while (tmp_2 < 6) {
      tmp_3[tmp_2] = -99.0;
      tmp_2 = tmp_2 + 1 | 0;
    }
    var l = new Level(0, 0, x, 6.1, tmp_1, tmp_3, 0.0, 2.55, listOf(new Deed(0, 0)));
    var p = new Play(l, imul(this.t9_1, 3) + this.a9_1.fg() | 0);
    p.ed_1.qf_1[2] = (this.t9_1 % 2 | 0) === 0 ? 1.3 : -1.3;
    this.h9_1 = p;
    this.b9_1.ad(-3.1, 0.55, 3.1, 9.4);
    this.b9_1.bd(p, this.gg(), false);
    this.pe();
  };
  protoOf(Game).gg = function () {
    var tmp0_safe_receiver = this.a9_1.eg();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o7_1;
    return tmp1_elvis_lhs == null ? 5 : tmp1_elvis_lhs;
  };
  protoOf(Game).hg = function (w, n) {
    this.e9_1 = w;
    this.f9_1 = n;
    begin(this, this.cg(w, n), imul(w, 30) + n | 0);
  };
  protoOf(Game).ig = function (d) {
    this.e9_1 = -1;
    this.g9_1 = d;
    var l = this.dg(d);
    begin(this, l, d - l.da_1 | 0);
  };
  protoOf(Game).jg = function () {
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (this.d9_1.equals(Phase_HOME_getInstance()) || this.p9_1)
      return Unit_instance;
    if (this.d9_1.equals(Phase_WON_getInstance())) {
      p.td_1 = false;
      p.ed_1.sf_1 = false;
      this.q9_1 = false;
      this.o9_1 = p.cd_1.ma();
    } else if (!pay(this))
      return Unit_instance;
    this.d9_1 = Phase_PLAY_getInstance();
    this.i9_1 = 0;
    this.k9_1 = 0;
    this.l9_1 = false;
    this.j9_1 = this.e9_1 < 0 ? this.a9_1.ba(this.g9_1) : this.a9_1.aa(this.e9_1, this.f9_1);
    p.jg();
    this.b9_1.kg();
    if (this.r9_1 || (this.e9_1 === 0 && this.f9_1 === 1 && this.j9_1 === 0)) {
      p.oe(false);
    }
    this.pe();
  };
  protoOf(Game).lg = function () {
    if (!this.p9_1)
      return Unit_instance;
    this.p9_1 = false;
    this.o9_1 = this.o9_1 + 5 | 0;
    this.a9_1.qe(_get_key__e6bh8y(this), this.o9_1);
    this.mg();
    this.pe();
  };
  protoOf(Game).ng = function () {
    if (!this.p9_1 || this.a9_1.vf() < 300)
      return Unit_instance;
    var _receiver__tnumb7 = this.a9_1;
    _receiver__tnumb7.wf(_receiver__tnumb7.vf() - 300 | 0);
    this.lg();
  };
  protoOf(Game).og = function () {
    if (!this.p9_1)
      return Unit_instance;
    this.p9_1 = false;
    if (this.o9_1 > 0) {
      this.pe();
      return Unit_instance;
    }
    if (_get_stake__b8zjah(this)) {
      this.a9_1.qg(this.y8_1.pg());
    }
    this.a9_1.qe(_get_key__e6bh8y(this), null);
    var tmp = this;
    var tmp0_safe_receiver = this.h9_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.cd_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.ma();
    tmp.o9_1 = tmp2_elvis_lhs == null ? 5 : tmp2_elvis_lhs;
    this.jg();
  };
  protoOf(Game).rg = function (px, py) {
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var o = this.b9_1.sg(px, py);
    this.v9_1 = true;
    this.s9_1 = 0.0;
    p.rg(o[0], o[1]);
    this.b9_1.tg(o[0], o[1]);
  };
  protoOf(Game).ug = function (px, py) {
    if (!this.v9_1)
      return Unit_instance;
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var o = this.b9_1.sg(px, py);
    p.ug(o[0], o[1]);
    this.b9_1.tg(o[0], o[1]);
  };
  protoOf(Game).vg = function (px, py) {
    if (!this.v9_1)
      return Unit_instance;
    this.v9_1 = false;
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var o = this.b9_1.sg(px, py);
    p.wg(o[0], o[1]);
  };
  protoOf(Game).xg = function () {
    this.v9_1 = false;
  };
  protoOf(Game).yg = function (on) {
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (!this.d9_1.equals(Phase_PLAY_getInstance()) && !this.d9_1.equals(Phase_LOST_getInstance()))
      return Unit_instance;
    if (on) {
      if (!this.p9_1 && p.bh() && pay(this)) {
        p.ah();
        this.d9_1 = Phase_PLAY_getInstance();
      }
    } else {
      p.zg();
    }
    this.pe();
  };
  protoOf(Game).mg = function () {
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (!this.d9_1.equals(Phase_PLAY_getInstance()) && !this.d9_1.equals(Phase_LOST_getInstance()) || this.p9_1 || !p.bh() || !pay(this))
      return Unit_instance;
    p.mg();
    this.d9_1 = Phase_PLAY_getInstance();
    this.pe();
  };
  protoOf(Game).ch = function () {
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (!this.d9_1.equals(Phase_PLAY_getInstance()) && !this.d9_1.equals(Phase_LOST_getInstance()) || this.p9_1)
      return Unit_instance;
    var id = '' + this.e9_1 + ':' + this.f9_1 + ':' + this.g9_1;
    if (!(this.n9_1 === id)) {
      if (this.a9_1.dh() <= 0) {
        this.m9_1 = Aid_HINT_getInstance();
        this.pe();
        return Unit_instance;
      }
      var _receiver__tnumb7 = this.a9_1;
      var _unary__edvuaz = _receiver__tnumb7.dh();
      _receiver__tnumb7.eh(_unary__edvuaz - 1 | 0);
      this.n9_1 = id;
    }
    this.m9_1 = null;
    this.d9_1 = Phase_PLAY_getInstance();
    p.fh();
    this.b9_1.kg();
    this.pe();
  };
  protoOf(Game).gh = function (a) {
    if (a.equals(Aid_HINT_getInstance())) {
      this.ch();
      return Unit_instance;
    }
    var tmp0_elvis_lhs = this.h9_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (!this.d9_1.equals(Phase_PLAY_getInstance()) && !this.d9_1.equals(Phase_LOST_getInstance()) || this.p9_1 || (a.equals(Aid_MAGNET_getInstance()) ? p.ed_1.sf_1 : p.td_1))
      return Unit_instance;
    if (this.a9_1.hh(a) <= 0) {
      this.m9_1 = a;
      this.pe();
      return Unit_instance;
    }
    this.a9_1.ih(a, this.a9_1.hh(a) - 1 | 0);
    this.m9_1 = null;
    this.q9_1 = true;
    if (a.equals(Aid_MAGNET_getInstance()))
      p.ed_1.sf_1 = true;
    else
      p.td_1 = true;
    this.pe();
  };
  protoOf(Game).jh = function (a) {
    if (this.a9_1.vf() < 80)
      return Unit_instance;
    var _receiver__tnumb7 = this.a9_1;
    _receiver__tnumb7.wf(_receiver__tnumb7.vf() - 80 | 0);
    this.kh(a);
  };
  protoOf(Game).kh = function (a) {
    this.a9_1.ih(a, this.a9_1.hh(a) + 1 | 0);
    this.gh(a);
  };
  protoOf(Game).lh = function () {
    this.m9_1 = null;
    this.pe();
  };
  protoOf(Game).mh = function (i) {
    var tmp0_safe_receiver = this.h9_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      tmp0_safe_receiver.lf(i);
    }
  };
  protoOf(Game).nh = function () {
    if (!this.l9_1 && this.d9_1.equals(Phase_WON_getInstance())) {
      this.l9_1 = true;
      var _receiver__tnumb7 = this.a9_1;
      _receiver__tnumb7.wf(_receiver__tnumb7.vf() + imul(this.k9_1, 2) | 0);
      this.pe();
    }
  };
  protoOf(Game).pe = function () {
    var p = this.h9_1;
    var tmp = this.d9_1;
    var tmp_0 = this.e9_1;
    var tmp_1 = this.f9_1;
    var tmp_2 = this.g9_1;
    var tmp_3 = this.a9_1.vf();
    var tmp_4 = this.a9_1.dh();
    var tmp1_safe_receiver = p == null ? null : p.ed_1;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.tf();
    var tmp_5 = tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
    var tmp_6;
    if ((p == null ? null : p.bh()) === true) {
      tmp_6 = p.ae_1 > 20 || this.d9_1.equals(Phase_LOST_getInstance());
    } else {
      tmp_6 = false;
    }
    var tmp_7 = tmp_6;
    var tmp_8 = equals(p == null ? null : p.hd_1, Phase_BACK_getInstance());
    var tmp_9 = equals(p == null ? null : p.hd_1, Phase_WAIT_getInstance());
    var tmp_10 = (p == null ? null : p.oh()) === true;
    var tmp_11 = _get_coach__iwgmfd(this);
    var tmp_12 = this.m9_1;
    var tmp_13 = this.i9_1;
    var tmp_14 = this.j9_1;
    var tmp_15 = this.k9_1;
    var tmp_16 = this.l9_1;
    var tmp8_elvis_lhs = p == null ? null : p.pd_1;
    var tmp_17 = (tmp8_elvis_lhs == null ? 0 : tmp8_elvis_lhs) > 0;
    var tmp_18 = this.o9_1;
    var tmp10_safe_receiver = p == null ? null : p.cd_1;
    var tmp11_elvis_lhs = tmp10_safe_receiver == null ? null : tmp10_safe_receiver.ma();
    var tmp_19 = tmp11_elvis_lhs == null ? 5 : tmp11_elvis_lhs;
    var tmp_20 = this.p9_1;
    var tmp_21 = _get_stake__b8zjah(this);
    var tmp_22;
    if (this.d9_1.equals(Phase_HOME_getInstance())) {
      tmp_22 = this.u9_1;
    } else {
      var tmp13_safe_receiver = p == null ? null : p.cd_1;
      var tmp14_elvis_lhs = tmp13_safe_receiver == null ? null : tmp13_safe_receiver.uf();
      tmp_22 = tmp14_elvis_lhs == null ? 0 : tmp14_elvis_lhs;
    }
    var tmp_23 = tmp_22;
    var tmp_24 = this.a9_1.hh(Aid_MAGNET_getInstance());
    var tmp_25 = this.a9_1.hh(Aid_SLOW_getInstance());
    var tmp16_safe_receiver = p == null ? null : p.ed_1;
    var tmp_26 = (tmp16_safe_receiver == null ? null : tmp16_safe_receiver.sf_1) === true;
    var h = new Hud(tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_7, tmp_8, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_17, this.z8_1, tmp_18, tmp_19, tmp_20, tmp_21, tmp_23, tmp_24, tmp_25, tmp_26, (p == null ? null : p.td_1) === true);
    if (!h.equals(this.w9_1)) {
      this.w9_1 = h;
      this.y8_1.ph(h);
    }
  };
  protoOf(Game).qh = function () {
    this.w9_1 = null;
    this.pe();
  };
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    Phase_HOME_instance = new Phase('HOME', 0);
    Phase_PLAY_instance = new Phase('PLAY', 1);
    Phase_WON_instance = new Phase('WON', 2);
    Phase_LOST_instance = new Phase('LOST', 3);
  }
  var Phase_HOME_instance;
  var Phase_PLAY_instance;
  var Phase_WON_instance;
  var Phase_LOST_instance;
  function Phase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    Coach_NONE_instance = new Coach('NONE', 0);
    Coach_CUT_instance = new Coach('CUT', 1);
    Coach_DROPS_instance = new Coach('DROPS', 2);
    Coach_REWIND_instance = new Coach('REWIND', 3);
    Coach_RING_instance = new Coach('RING', 4);
    Coach_PUFF_instance = new Coach('PUFF', 5);
    Coach_THORN_instance = new Coach('THORN', 6);
    Coach_BELL_instance = new Coach('BELL', 7);
    Coach_SHROOM_instance = new Coach('SHROOM', 8);
    Coach_PLANK_instance = new Coach('PLANK', 9);
    Coach_HOLE_instance = new Coach('HOLE', 10);
    Coach_BUG_instance = new Coach('BUG', 11);
    Coach_WORM_instance = new Coach('WORM', 12);
    Coach_WHEEL_instance = new Coach('WHEEL', 13);
    Coach_MOON_instance = new Coach('MOON', 14);
  }
  var Coach_NONE_instance;
  var Coach_CUT_instance;
  var Coach_DROPS_instance;
  var Coach_REWIND_instance;
  var Coach_RING_instance;
  var Coach_PUFF_instance;
  var Coach_THORN_instance;
  var Coach_BELL_instance;
  var Coach_SHROOM_instance;
  var Coach_PLANK_instance;
  var Coach_HOLE_instance;
  var Coach_BUG_instance;
  var Coach_WORM_instance;
  var Coach_WHEEL_instance;
  var Coach_MOON_instance;
  function Coach(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Phase_HOME_getInstance() {
    static_init();
    return Phase_HOME_instance;
  }
  function Phase_PLAY_getInstance() {
    static_init();
    return Phase_PLAY_instance;
  }
  function Phase_WON_getInstance() {
    static_init();
    return Phase_WON_instance;
  }
  function Phase_LOST_getInstance() {
    static_init();
    return Phase_LOST_instance;
  }
  function Coach_NONE_getInstance() {
    static_init_0();
    return Coach_NONE_instance;
  }
  function Coach_CUT_getInstance() {
    static_init_0();
    return Coach_CUT_instance;
  }
  function Coach_DROPS_getInstance() {
    static_init_0();
    return Coach_DROPS_instance;
  }
  function Coach_REWIND_getInstance() {
    static_init_0();
    return Coach_REWIND_instance;
  }
  function Coach_RING_getInstance() {
    static_init_0();
    return Coach_RING_instance;
  }
  function Coach_PUFF_getInstance() {
    static_init_0();
    return Coach_PUFF_instance;
  }
  function Coach_THORN_getInstance() {
    static_init_0();
    return Coach_THORN_instance;
  }
  function Coach_BELL_getInstance() {
    static_init_0();
    return Coach_BELL_instance;
  }
  function Coach_SHROOM_getInstance() {
    static_init_0();
    return Coach_SHROOM_instance;
  }
  function Coach_PLANK_getInstance() {
    static_init_0();
    return Coach_PLANK_instance;
  }
  function Coach_HOLE_getInstance() {
    static_init_0();
    return Coach_HOLE_instance;
  }
  function Coach_BUG_getInstance() {
    static_init_0();
    return Coach_BUG_instance;
  }
  function Coach_WORM_getInstance() {
    static_init_0();
    return Coach_WORM_instance;
  }
  function Coach_WHEEL_getInstance() {
    static_init_0();
    return Coach_WHEEL_instance;
  }
  function Coach_MOON_getInstance() {
    static_init_0();
    return Coach_MOON_instance;
  }
  function Companion_9() {
    Companion_instance_9 = this;
    this.rh_1 = new Long(705032704, 1);
    this.sh_1 = new Long(-259084288, 27);
  }
  var Companion_instance_9;
  function Companion_getInstance_9() {
    if (Companion_instance_9 == null)
      new Companion_9();
    return Companion_instance_9;
  }
  function Beat() {
    Companion_getInstance_9();
    this.th_1 = 0;
    this.uh_1 = 0;
    this.vh_1 = null;
    this.wh_1 = new Steady();
    this.xh_1 = new Long(0, 0);
    this.yh_1 = new Long(0, 0);
    this.zh_1 = new Long(0, 0);
    this.ai_1 = longArray(4);
    this.bi_1 = 0;
    this.ci_1 = 1 / 60.0;
  }
  protoOf(Beat).di = function () {
    return Pace_instance.ri(this.th_1, this.wh_1.gi_1);
  };
  protoOf(Beat).si = function (t) {
    if (compare(t, this.xh_1) <= 0)
      return false;
    if (equalsLong(this.xh_1, new Long(0, 0)) || compare(subtract(t, this.xh_1), new Long(1000000000, 0)) > 0) {
      if (!equalsLong(this.xh_1, new Long(0, 0)) && compare(subtract(t, this.xh_1), new Long(-259084288, 27)) > 0) {
        this.wh_1.ti();
      }
      this.zh_1 = add(t, new Long(705032704, 1));
      this.xh_1 = t;
      this.yh_1 = t;
      this.bi_1 = 0;
      fill(this.ai_1, new Long(0, 0));
      return true;
    }
    var _unary__edvuaz = this.bi_1;
    this.bi_1 = _unary__edvuaz + 1 | 0;
    this.ai_1[_unary__edvuaz & 3] = subtract(t, this.xh_1);
    this.xh_1 = t;
    var g = new Long(-1, 2147483647);
    var indexedObject = this.ai_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var x = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (compare(new Long(1, 0), x) <= 0 ? compare(x, g) < 0 : false)
        g = x;
    }
    var tmp = this;
    // Inline function 'kotlin.Long.div' call
    var this_0 = g;
    tmp.ci_1 = toNumber(this_0) / 1.0E9;
    var p = this.di();
    if (!Pace_instance.ui(subtract(t, this.yh_1), p))
      return false;
    // Inline function 'kotlin.Long.div' call
    var this_1 = subtract(t, this.yh_1);
    var dt = toNumber(this_1) / 1.0E9;
    this.yh_1 = t;
    if (compare(t, this.zh_1) > 0 && this.wh_1.wi(dt, this.ci_1 * Pace_instance.vi(1 / this.ci_1, p), p, this.uh_1)) {
      var tmp0_safe_receiver = this.vh_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.wh_1.gi_1);
    }
    return true;
  };
  protoOf(Beat).xi = function () {
    this.wh_1.ti();
  };
  function Pace() {
    this.qi_1 = 0.82;
  }
  protoOf(Pace).ui = function (since, wanted) {
    return wanted <= 0 || compare(since, numberToLong(0.82 * 1.0E9 / wanted)) >= 0;
  };
  protoOf(Pace).vi = function (hz, wanted) {
    if (wanted <= 0 || hz <= 0.0)
      return 1;
    var x = 0.82 * hz / wanted;
    var n = numberToInt(x);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b = x - n > 1.0E-4 ? n + 1 | 0 : n;
    return Math.max(1, b);
  };
  protoOf(Pace).ri = function (a, b) {
    var tmp;
    if (a === 0) {
      tmp = b;
    } else if (b === 0) {
      tmp = a;
    } else {
      // Inline function 'kotlin.comparisons.minOf' call
      tmp = Math.min(a, b);
    }
    return tmp;
  };
  var Pace_instance;
  function Pace_getInstance() {
    return Pace_instance;
  }
  function Companion_10() {
    this.yi_1 = 0.5;
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    return Companion_instance_10;
  }
  function Steady(span, wait) {
    span = span === VOID ? 2.0 : span;
    wait = wait === VOID ? 60.0 : wait;
    this.ei_1 = span;
    this.fi_1 = wait;
    this.gi_1 = 0;
    this.hi_1 = 0.0;
    this.ii_1 = 0;
    this.ji_1 = 0;
    this.ki_1 = 0;
    this.li_1 = 0.0;
    this.mi_1 = 0;
    this.ni_1 = 0;
    this.oi_1 = false;
    this.pi_1 = 0.0;
  }
  protoOf(Steady).wi = function (dt, expected, pace, heat) {
    if (dt <= 0.0 || dt > 0.5 || expected <= 0.0)
      return false;
    if (this.pi_1 > 0.0) {
      this.pi_1 = this.pi_1 - dt;
      return false;
    }
    this.hi_1 = this.hi_1 + dt;
    this.ii_1 = this.ii_1 + 1 | 0;
    if (dt > 1.4 * expected) {
      this.ji_1 = this.ji_1 + 1 | 0;
    }
    if (this.hi_1 < this.ei_1)
      return false;
    var share = this.ji_1 / this.ii_1;
    var t = this.hi_1;
    this.hi_1 = 0.0;
    this.ii_1 = 0;
    this.ji_1 = 0;
    if (share > (pace === 0 ? 0.1 : 0.3)) {
      this.li_1 = 0.0;
      this.ki_1 = this.ki_1 + 1 | 0;
      var enough = this.oi_1 ? 1 : 2;
      if (this.ki_1 < enough)
        return false;
      this.ki_1 = 0;
      var next = pace === 0 ? 60 : 30;
      if (pace === 30 || next === this.gi_1)
        return false;
      this.gi_1 = next;
      this.mi_1 = this.mi_1 + 1 | 0;
      this.ni_1 = heat;
      this.oi_1 = false;
      this.pi_1 = 0.5;
      return true;
    }
    this.ki_1 = 0;
    if (share > 0.02) {
      this.li_1 = 0.0;
      return false;
    }
    this.li_1 = this.li_1 + t;
    if (this.oi_1 && this.li_1 >= 30.0)
      this.oi_1 = false;
    if (this.gi_1 === 0 || this.mi_1 >= 3 || this.li_1 < this.fi_1 * this.mi_1 || (this.ni_1 > 0 && heat >= this.ni_1))
      return false;
    this.gi_1 = this.gi_1 === 30 ? 60 : 0;
    this.li_1 = 0.0;
    this.oi_1 = true;
    this.pi_1 = 0.5;
    return true;
  };
  protoOf(Steady).ti = function () {
    var was = this.gi_1;
    this.gi_1 = 0;
    this.hi_1 = 0.0;
    this.ii_1 = 0;
    this.ji_1 = 0;
    this.ki_1 = 0;
    this.li_1 = 0.0;
    this.mi_1 = 0;
    this.ni_1 = 0;
    this.oi_1 = false;
    this.pi_1 = 0.0;
    return !(was === 0);
  };
  function get_REWARDS() {
    _init_properties_Save_kt__3e3icd();
    return REWARDS;
  }
  var REWARDS;
  function get_POT_PRICES() {
    _init_properties_Save_kt__3e3icd();
    return POT_PRICES;
  }
  var POT_PRICES;
  function get_CORD_PRICES() {
    _init_properties_Save_kt__3e3icd();
    return CORD_PRICES;
  }
  var CORD_PRICES;
  function get_GIFTS() {
    _init_properties_Save_kt__3e3icd();
    return GIFTS;
  }
  var GIFTS;
  function Gift(coins, hints, magnets, slows) {
    hints = hints === VOID ? 0 : hints;
    magnets = magnets === VOID ? 0 : magnets;
    slows = slows === VOID ? 0 : slows;
    this.zi_1 = coins;
    this.aj_1 = hints;
    this.bj_1 = magnets;
    this.cj_1 = slows;
  }
  protoOf(Gift).dj = function (a) {
    var tmp;
    switch (a.p1_1) {
      case 0:
        tmp = this.aj_1;
        break;
      case 1:
        tmp = this.bj_1;
        break;
      case 2:
        tmp = this.cj_1;
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  };
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    Aid_HINT_instance = new Aid('HINT', 0);
    Aid_MAGNET_instance = new Aid('MAGNET', 1);
    Aid_SLOW_instance = new Aid('SLOW', 2);
  }
  var Aid_HINT_instance;
  var Aid_MAGNET_instance;
  var Aid_SLOW_instance;
  function values() {
    static_init_1();
    return [Aid_HINT_getInstance(), Aid_MAGNET_getInstance(), Aid_SLOW_getInstance()];
  }
  function valueOf(value) {
    static_init_1();
    switch (value) {
      case 'HINT':
        return Aid_HINT_getInstance();
      case 'MAGNET':
        return Aid_MAGNET_getInstance();
      case 'SLOW':
        return Aid_SLOW_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.ropecutgarden.core.Aid.' + value);
        break;
    }
  }
  function get_entries() {
    static_init_1();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function Aid(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function int($this, k, d) {
    var tmp0_safe_receiver = $this.y9_1.ej(k);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  }
  function put($this, k, x) {
    return $this.y9_1.fj(k, x.toString());
  }
  function _get_key__e6bh8y_0($this, $receiver) {
    var tmp;
    switch ($receiver.p1_1) {
      case 0:
        tmp = 'hints';
        break;
      case 1:
        tmp = 'magnets';
        break;
      case 2:
        tmp = 'slows';
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function since($this, now) {
    var tmp0_safe_receiver = $this.y9_1.ej('heart_at');
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toLongOrNull(tmp0_safe_receiver);
    // Inline function 'kotlin.let' call
    var it = tmp1_elvis_lhs == null ? now : tmp1_elvis_lhs;
    return compare(it, now) > 0 ? now : it;
  }
  function hearts($this, now, n) {
    var wait = $this.gj(now);
    put($this, 'hearts', coerceIn(n, 0, 5));
    var tmp;
    if (wait === 0) {
      tmp = now;
    } else {
      // Inline function 'kotlin.Long.minus' call
      var other = 1800 - wait | 0;
      tmp = subtract(now, fromInt(other));
    }
    $this.y9_1.fj('heart_at', tmp.toString());
  }
  function begun($this) {
    var tmp0_safe_receiver = $this.y9_1.ej('seeds');
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(32)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.mapNotNull' call
      // Inline function 'kotlin.collections.mapNotNullTo' call
      var destination = ArrayList_init_$Create$();
      // Inline function 'kotlin.collections.forEach' call
      var _iterator__ex2g4s = tmp1_safe_receiver.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        var p = split(element, charArrayOf([_Char___init__impl__6a9atx(58)]));
        var tmp0_safe_receiver_0 = getOrNull_0(p, 1);
        var n = tmp0_safe_receiver_0 == null ? null : toIntOrNull(tmp0_safe_receiver_0);
        var tmp0_safe_receiver_1 = n == null ? null : to(p.o(0), n);
        if (tmp0_safe_receiver_1 == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          destination.n(tmp0_safe_receiver_1);
        }
      }
      tmp = destination;
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs;
  }
  function mark($this, key, i) {
    var tmp0_safe_receiver = $this.y9_1.ej(key);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : getOrNull_1(tmp0_safe_receiver, i);
    var tmp;
    var tmp_0 = tmp1_safe_receiver;
    if ((tmp_0 == null ? null : new Char(tmp_0)) == null) {
      tmp = null;
    } else {
      tmp = digitToIntOrNull(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
  }
  function mark_0($this, key, i, m) {
    var tmp0_elvis_lhs = $this.y9_1.ej(key);
    var s = new StringBuilder(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    while (s.a() <= i) {
      s.q5(_Char___init__impl__6a9atx(48));
    }
    var tmp1_elvis_lhs = digitToIntOrNull(s.b(i));
    if (m > (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs)) {
      var t = s.toString();
      $this.y9_1.fj(key, substring(t, 0, i) + m + substring_0(t, i + 1 | 0));
    }
  }
  function hand($this, g, times) {
    times = times === VOID ? 1 : times;
    $this.wf($this.vf() + imul(g.zi_1, times) | 0);
    var _iterator__ex2g4s = get_entries().f();
    while (_iterator__ex2g4s.g()) {
      var a = _iterator__ex2g4s.h();
      if (g.dj(a) > 0) {
        $this.ih(a, $this.hh(a) + imul(g.dj(a), times) | 0);
      }
    }
  }
  function missed($this, today) {
    // Inline function 'kotlin.let' call
    var it = int($this, 'str_day', -99);
    return it > (today + 1 | 0) ? 0 : coerceAtLeast((today - it | 0) - 1 | 0, 0);
  }
  function parse($this, text) {
    // Inline function 'kotlin.text.trim' call
    var tmp$ret$0 = toString_1(trim_0(isCharSequence(text) ? text : THROW_CCE()));
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(tmp$ret$0, charArrayOf([_Char___init__impl__6a9atx(10)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$3 = trim(item, charArrayOf([_Char___init__impl__6a9atx(13)]));
      destination.n(tmp$ret$3);
    }
    var l = destination;
    if (l.i() < 3 || l.i() > 4000 || !(l.o(0) === 'ROPE CUT GARDEN 1') || !startsWith(last(l), '#'))
      return null;
    var body = l.h1(1, l.i() - 1 | 0);
    if (!(last(l) === '#' + sum($this, joinToString_0(body, '\n'))))
      return null;
    // Inline function 'kotlin.collections.associate' call
    var capacity = coerceAtLeast(mapCapacity(collectionSizeOrDefault(body, 10)), 16);
    // Inline function 'kotlin.collections.associateTo' call
    var destination_0 = LinkedHashMap_init_$Create$_0(capacity);
    var _iterator__ex2g4s_0 = body.f();
    while (_iterator__ex2g4s_0.g()) {
      var element = _iterator__ex2g4s_0.h();
      var i = indexOf_1(element, _Char___init__impl__6a9atx(61));
      if (i < 1)
        return null;
      // Inline function 'kotlin.collections.plusAssign' call
      var pair = to(substring(element, 0, i), substring_0(element, i + 1 | 0));
      destination_0.a3(pair.o7_1, pair.p7_1);
    }
    return destination_0;
  }
  function sum($this, s) {
    var h = -2128831035;
    var inductionVariable = 0;
    var last = s.length;
    while (inductionVariable < last) {
      var c = charCodeAt(s, inductionVariable);
      inductionVariable = inductionVariable + 1 | 0;
      var tmp = h;
      // Inline function 'kotlin.code' call
      h = tmp ^ Char__toInt_impl_vasixd(c);
      h = imul(h, 16777619);
    }
    // Inline function 'kotlin.toUInt' call
    var this_0 = h;
    var tmp$ret$1 = _UInt___init__impl__l7qpdl(this_0);
    return toString_4(tmp$ret$1, 16);
  }
  function Companion_11() {
    this.hj_1 = 'ROPE CUT GARDEN 1';
    this.ij_1 = 100;
  }
  var Companion_instance_11;
  function Companion_getInstance_11() {
    return Companion_instance_11;
  }
  function Save$seeds$lambda(it) {
    return it.o7_1 + ':' + it.p7_1;
  }
  function Save$export$lambda(this$0) {
    return function (it) {
      return it + '=' + this$0.y9_1.ej(it);
    };
  }
  function Save(v) {
    this.y9_1 = v;
  }
  protoOf(Save).wf = function (x) {
    return put(this, 'coins', coerceIn(x, 0, 9999999));
  };
  protoOf(Save).vf = function () {
    return int(this, 'coins', 200);
  };
  protoOf(Save).eh = function (x) {
    return this.ih(Aid_HINT_getInstance(), x);
  };
  protoOf(Save).dh = function () {
    return this.hh(Aid_HINT_getInstance());
  };
  protoOf(Save).hh = function (a) {
    return int(this, _get_key__e6bh8y_0(this, a), a.equals(Aid_HINT_getInstance()) ? 3 : 2);
  };
  protoOf(Save).ih = function (a, x) {
    return put(this, _get_key__e6bh8y_0(this, a), coerceIn(x, 0, 999));
  };
  protoOf(Save).jj = function (now) {
    var n = int(this, 'hearts', 5);
    var tmp;
    if (n >= 5) {
      tmp = 5;
    } else {
      // Inline function 'kotlin.Long.div' call
      var this_0 = subtract(now, since(this, now));
      var tmp$ret$0 = divide(this_0, fromInt(1800));
      tmp = convertToInt(coerceAtMost_0(add(numberToLong(n), tmp$ret$0), new Long(5, 0)));
    }
    return tmp;
  };
  protoOf(Save).gj = function (now) {
    var tmp;
    if (this.jj(now) >= 5) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = subtract(now, since(this, now));
      var tmp$ret$0 = modulo(this_0, fromInt(1800));
      tmp = convertToInt(subtract(numberToLong(1800), tmp$ret$0));
    }
    return tmp;
  };
  protoOf(Save).qg = function (now) {
    return hearts(this, now, this.jj(now) - 1 | 0);
  };
  protoOf(Save).kj = function (now, n) {
    return hearts(this, now, this.jj(now) + n | 0);
  };
  protoOf(Save).z9 = function (world, n) {
    return world >= 0 && (imul(world, 30) + n | 0) > 10 && this.aa(world, n) === 0;
  };
  protoOf(Save).ca = function (level) {
    var tmp0 = begun(this);
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.o7_1 === level) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_safe_receiver = tmp$ret$0;
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.p7_1;
  };
  protoOf(Save).qe = function (level, n) {
    var tmp = n == null ? emptyList() : listOf(to(level, n));
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = begun(this);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (!(element.o7_1 === level)) {
        destination.n(element);
      }
    }
    var l = plus_0(tmp, destination);
    var tmp_0;
    if (l.p()) {
      tmp_0 = null;
    } else {
      var tmp_1 = take(l, 8);
      tmp_0 = joinToString_0(tmp_1, ' ', VOID, VOID, VOID, VOID, Save$seeds$lambda);
    }
    this.y9_1.fj('seeds', tmp_0);
  };
  protoOf(Save).lj = function () {
    return int(this, 'road', 0);
  };
  protoOf(Save).mj = function () {
    return this.fg() >= imul(this.lj() + 1 | 0, 5);
  };
  protoOf(Save).nj = function () {
    if (!this.mj())
      return null;
    var n = this.lj() + 1 | 0;
    put(this, 'road', n);
    // Inline function 'kotlin.also' call
    var this_0 = roadGift(n);
    hand(this, this_0);
    return this_0;
  };
  protoOf(Save).aa = function (world, n) {
    return mark(this, 'w' + world, n - 1 | 0);
  };
  protoOf(Save).oj = function (world) {
    var tmp0_safe_receiver = this.y9_1.ej('w' + world);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.count' call
      var count = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (!(element === _Char___init__impl__6a9atx(48))) {
          count = count + 1 | 0;
        }
      }
      tmp = count;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).pj = function (world) {
    var tmp0_safe_receiver = this.y9_1.ej('w' + world);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.sumOf' call
      var sum = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var tmp0_elvis_lhs = digitToIntOrNull(element);
        // Inline function 'kotlin.let' call
        var m = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
        var tmp_1;
        if (m > 1) {
          // Inline function 'kotlin.comparisons.minOf' call
          var a = m - 1 | 0;
          tmp_1 = Math.min(a, 3);
        } else {
          tmp_1 = 0;
        }
        sum = tmp_0 + tmp_1 | 0;
      }
      tmp = sum;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).qj = function (world) {
    var tmp0_safe_receiver = this.y9_1.ej('w' + world);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.count' call
      var count = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        if (element === _Char___init__impl__6a9atx(53)) {
          count = count + 1 | 0;
        }
      }
      tmp = count;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).fg = function () {
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var progression = until(0, 6);
    var inductionVariable = progression.w6_1;
    var last = progression.x6_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp = sum;
        var it = element;
        sum = tmp + this.oj(it) | 0;
      }
       while (!(element === last));
    return sum;
  };
  protoOf(Save).rj = function (world, n) {
    if (this.aa(world, n) > 0)
      return true;
    var gap = 0;
    var inductionVariable = 0;
    if (inductionVariable <= world)
      do {
        var w = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 1;
        var last = w === world ? n - 1 | 0 : 30;
        if (inductionVariable_0 <= last)
          do {
            var k = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp;
            if (this.aa(w, k) === 0) {
              gap = gap + 1 | 0;
              tmp = gap > 2;
            } else {
              tmp = false;
            }
            if (tmp)
              return false;
          }
           while (!(k === last));
      }
       while (!(w === world));
    return true;
  };
  protoOf(Save).sj = function (world, n) {
    var from = imul(world, 30) + n | 0;
    var all = 180;
    var inductionVariable = from;
    if (inductionVariable < all)
      $l$loop: do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.aa(k / 30 | 0, (k % 30 | 0) + 1 | 0) === 0) {
          if (this.rj(k / 30 | 0, (k % 30 | 0) + 1 | 0))
            return to(k / 30 | 0, (k % 30 | 0) + 1 | 0);
          break $l$loop;
        }
      }
       while (inductionVariable < all);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < all)
      do {
        var k_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.aa(k_0 / 30 | 0, (k_0 % 30 | 0) + 1 | 0) === 0)
          return to(k_0 / 30 | 0, (k_0 % 30 | 0) + 1 | 0);
      }
       while (inductionVariable_0 < all);
    return null;
  };
  protoOf(Save).eg = function (world, n, $super) {
    world = world === VOID ? this.tj() / 100 | 0 : world;
    n = n === VOID ? this.tj() % 100 | 0 : n;
    return $super === VOID ? this.sj(world, n) : $super.sj.call(this, world, n);
  };
  protoOf(Save).uj = function (x) {
    return put(this, 'last', x);
  };
  protoOf(Save).tj = function () {
    return int(this, 'last', 0);
  };
  protoOf(Save).vj = function (x) {
    return put(this, 'wins', x);
  };
  protoOf(Save).wj = function () {
    return int(this, 'wins', 0);
  };
  protoOf(Save).xf = function (world, n, m) {
    mark_0(this, 'w' + world, n - 1 | 0, m);
    this.uj(imul(world, 100) + n | 0);
    var _unary__edvuaz = this.wj();
    this.vj(_unary__edvuaz + 1 | 0);
  };
  protoOf(Save).ba = function (day) {
    // Inline function 'kotlin.let' call
    var it = Companion_instance_12.xj(day);
    return mark(this, 'm' + (imul(it.yj_1, 12) + it.zj_1 | 0), it.ak_1 - 1 | 0);
  };
  protoOf(Save).bk = function (day, today) {
    var tmp;
    if (day === today || this.ba(day) > 0) {
      tmp = true;
    } else {
      // Inline function 'kotlin.let' call
      var it = Companion_instance_12.xj(day);
      tmp = mark(this, 'o' + (imul(it.yj_1, 12) + it.zj_1 | 0), it.ak_1 - 1 | 0) > 0;
    }
    return tmp;
  };
  protoOf(Save).ck = function (day) {
    // Inline function 'kotlin.let' call
    var it = Companion_instance_12.xj(day);
    mark_0(this, 'o' + (imul(it.yj_1, 12) + it.zj_1 | 0), it.ak_1 - 1 | 0, 1);
    return Unit_instance;
  };
  protoOf(Save).yf = function (day, m) {
    var c = Companion_instance_12.xj(day);
    mark_0(this, 'm' + (imul(c.yj_1, 12) + c.zj_1 | 0), c.ak_1 - 1 | 0, m);
    var _unary__edvuaz = this.wj();
    this.vj(_unary__edvuaz + 1 | 0);
  };
  protoOf(Save).dk = function (x) {
    return put(this, 'pot', x);
  };
  protoOf(Save).ag = function () {
    return coerceIn(int(this, 'pot', 0), 0, get_POT_PRICES().length - 1 | 0);
  };
  protoOf(Save).ek = function (x) {
    return put(this, 'cord', x);
  };
  protoOf(Save).bg = function () {
    return coerceIn(int(this, 'cord', 0), 0, get_CORD_PRICES().length - 1 | 0);
  };
  protoOf(Save).fk = function (kind, i) {
    return i === 0 || mark(this, 'has_' + kind, i) > 0;
  };
  protoOf(Save).gk = function (kind, i) {
    return mark_0(this, 'has_' + kind, i, 1);
  };
  protoOf(Save).hk = function (k, d) {
    var tmp0_safe_receiver = this.y9_1.ej('is_' + k);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp0_safe_receiver === '1';
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  };
  protoOf(Save).ik = function (k, d, x) {
    return this.y9_1.fj('is_' + k, x ? '1' : '0');
  };
  protoOf(Save).jk = function (k) {
    var s = !(this.y9_1.ej('seen_' + k) == null);
    if (!s) {
      this.y9_1.fj('seen_' + k, '1');
    }
    return s;
  };
  protoOf(Save).kk = function () {
    return (int(this, 'gift_n', 0) % 7 | 0) + 1 | 0;
  };
  protoOf(Save).lk = function () {
    return int(this, 'gift_n', 0);
  };
  protoOf(Save).mk = function (today) {
    // Inline function 'kotlin.let' call
    var it = int(this, 'gift_day', -9);
    return it < today || it > (today + 1 | 0);
  };
  protoOf(Save).nk = function (today, times) {
    var n = this.kk();
    put(this, 'gift_day', today);
    put(this, 'gift_n', n);
    // Inline function 'kotlin.also' call
    var this_0 = get_GIFTS().o(n - 1 | 0);
    hand(this, this_0, times);
    return this_0;
  };
  protoOf(Save).ok = function (today, times, $super) {
    times = times === VOID ? 1 : times;
    return $super === VOID ? this.nk(today, times) : $super.nk.call(this, today, times);
  };
  protoOf(Save).pk = function () {
    return int(this, 'str_tickets', 1);
  };
  protoOf(Save).qk = function () {
    return int(this, 'str_best', 0);
  };
  protoOf(Save).rk = function (today) {
    var tmp;
    if (int(this, 'str_n', 0) > 0) {
      // Inline function 'kotlin.let' call
      var it = int(this, 'str_day', -99);
      tmp = it === today || it === (today + 1 | 0);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Save).sk = function (today) {
    var n = int(this, 'str_n', 0);
    return n > 0 && missed(this, today) <= this.pk() ? n : 0;
  };
  protoOf(Save).tk = function (today) {
    if (int(this, 'str_lost_day', -99) === today)
      return int(this, 'str_lost', 0);
    var n = int(this, 'str_n', 0);
    return n >= 2 && this.sk(today) === 0 && missed(this, today) <= (this.pk() + 2 | 0) ? n : 0;
  };
  protoOf(Save).uk = function (today) {
    if (this.rk(today))
      return null;
    var before = this.sk(today);
    var used = before > 0 ? missed(this, today) : 0;
    var lost = before === 0 ? this.tk(today) : 0;
    if (lost > 0) {
      put(this, 'str_lost', lost);
      put(this, 'str_lost_day', today);
    }
    var n = before + 1 | 0;
    var t = this.pk() - used | 0;
    var won = (n % 7 | 0) === 0 && t < 2;
    if (won) {
      t = t + 1 | 0;
    }
    put(this, 'str_n', n);
    put(this, 'str_day', today);
    put(this, 'str_tickets', t);
    if (n > this.qk()) {
      put(this, 'str_best', n);
    }
    var prize = milestone(n);
    if (!(prize == null)) {
      hand(this, prize);
    }
    return new StreakDay(n, used, won, prize);
  };
  protoOf(Save).vk = function (today) {
    var n = this.tk(today);
    if (n === 0)
      return null;
    var done = this.rk(today);
    put(this, 'str_n', n);
    put(this, 'str_day', today - 1 | 0);
    put(this, 'str_lost', 0);
    put(this, 'str_lost_day', -99);
    return done ? this.uk(today) : null;
  };
  protoOf(Save).wk = function () {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.y9_1.xk();
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (!(element === 'minute_day')) {
        destination.n(element);
      }
    }
    var tmp = sorted(destination);
    var body = joinToString_0(tmp, '\n', VOID, VOID, VOID, VOID, Save$export$lambda(this));
    return 'ROPE CUT GARDEN 1\n' + body + '\n#' + sum(this, body) + '\n';
  };
  protoOf(Save).yk = function (text) {
    var tmp0_elvis_lhs = parse(this, text);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    // Inline function 'kotlin.collections.sumOf' call
    var sum = 0;
    var progression = until(0, 6);
    var inductionVariable = progression.w6_1;
    var last = progression.x6_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var w = element;
        var tmp0_safe_receiver = p.m1('w' + w);
        var tmp_1;
        if (tmp0_safe_receiver == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.text.count' call
          var count = 0;
          var inductionVariable_0 = 0;
          while (inductionVariable_0 < charSequenceLength(tmp0_safe_receiver)) {
            var element_0 = charSequenceGet(tmp0_safe_receiver, inductionVariable_0);
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!(element_0 === _Char___init__impl__6a9atx(48))) {
              count = count + 1 | 0;
            }
          }
          tmp_1 = count;
        }
        var tmp1_elvis_lhs = tmp_1;
        sum = tmp_0 + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
      }
       while (!(element === last));
    return sum;
  };
  protoOf(Save).zk = function (text) {
    var tmp0_elvis_lhs = parse(this, text);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var _iterator__ex2g4s = toList_0(this.y9_1.xk()).f();
    while (_iterator__ex2g4s.g()) {
      var k = _iterator__ex2g4s.h();
      this.y9_1.fj(k, null);
    }
    // Inline function 'kotlin.collections.iterator' call
    var _iterator__ex2g4s_0 = p.n1().f();
    while (_iterator__ex2g4s_0.g()) {
      var _destruct__k2r9zo = _iterator__ex2g4s_0.h();
      // Inline function 'kotlin.collections.component1' call
      var k_0 = _destruct__k2r9zo.i1();
      // Inline function 'kotlin.collections.component2' call
      var x = _destruct__k2r9zo.j1();
      this.y9_1.fj(k_0, x);
    }
    return true;
  };
  function roadGift(n) {
    _init_properties_Save_kt__3e3icd();
    switch ((n - 1 | 0) % 6 | 0) {
      case 0:
        return new Gift(50);
      case 1:
        return new Gift(0, 0, 1);
      case 2:
        return new Gift(80);
      case 3:
        return new Gift(0, 1, 0, 1);
      case 4:
        return new Gift(120);
      default:
        return new Gift(200, 1, 1, 1);
    }
  }
  function nextMilestone(n) {
    _init_properties_Save_kt__3e3icd();
    var k = n + 1 | 0;
    while (milestone(k) == null) {
      k = k + 1 | 0;
    }
    return k;
  }
  function milestone(n) {
    _init_properties_Save_kt__3e3icd();
    return n === 3 ? new Gift(50, 1) : n === 7 ? new Gift(120, 2) : n === 14 ? new Gift(200, 3) : n === 30 ? new Gift(400, 5) : n > 30 && (n % 30 | 0) === 0 ? new Gift(400, 5) : null;
  }
  function StreakDay(days, used, ticket, prize) {
    this.al_1 = days;
    this.bl_1 = used;
    this.cl_1 = ticket;
    this.dl_1 = prize;
  }
  function Companion_12() {
  }
  protoOf(Companion_12).xj = function (days) {
    var z = days + 719468 | 0;
    var era = (z >= 0 ? z : z - 146096 | 0) / 146097 | 0;
    var doe = z - imul(era, 146097) | 0;
    var yoe = (((doe - (doe / 1460 | 0) | 0) + (doe / 36524 | 0) | 0) - (doe / 146096 | 0) | 0) / 365 | 0;
    var doy = doe - ((imul(365, yoe) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) | 0;
    var mp = (imul(5, doy) + 2 | 0) / 153 | 0;
    var m = mp < 10 ? mp + 3 | 0 : mp - 9 | 0;
    return new Civil((yoe + imul(era, 400) | 0) + (m <= 2 ? 1 : 0) | 0, m - 1 | 0, (doy - ((imul(153, mp) + 2 | 0) / 5 | 0) | 0) + 1 | 0);
  };
  protoOf(Companion_12).el = function (year, month, day) {
    // Inline function 'kotlin.floorDiv' call
    var q = month / 12 | 0;
    if ((month ^ 12) < 0 && !(imul(q, 12) === month)) {
      q = q - 1 | 0;
    }
    var y0 = year + q | 0;
    // Inline function 'kotlin.mod' call
    var r = month % 12 | 0;
    var m = (r + (12 & ((r ^ 12) & (r | (-r | 0))) >> 31) | 0) + 1 | 0;
    var y = m <= 2 ? y0 - 1 | 0 : y0;
    var era = (y >= 0 ? y : y - 399 | 0) / 400 | 0;
    var yoe = y - imul(era, 400) | 0;
    var doy = (((imul(153, m > 2 ? m - 3 | 0 : m + 9 | 0) + 2 | 0) / 5 | 0) + day | 0) - 1 | 0;
    var doe = ((imul(yoe, 365) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) + doy | 0;
    return (imul(era, 146097) + doe | 0) - 719468 | 0;
  };
  protoOf(Companion_12).fl = function (year, month, day, $super) {
    day = day === VOID ? 1 : day;
    return $super === VOID ? this.el(year, month, day) : $super.el.call(this, year, month, day);
  };
  protoOf(Companion_12).gl = function (days) {
    // Inline function 'kotlin.mod' call
    var r = (days + 3 | 0) % 7 | 0;
    return r + (7 & ((r ^ 7) & (r | (-r | 0))) >> 31) | 0;
  };
  var Companion_instance_12;
  function Companion_getInstance_12() {
    return Companion_instance_12;
  }
  function Civil(year, month, day) {
    this.yj_1 = year;
    this.zj_1 = month;
    this.ak_1 = day;
  }
  function Aid_HINT_getInstance() {
    static_init_1();
    return Aid_HINT_instance;
  }
  function Aid_MAGNET_getInstance() {
    static_init_1();
    return Aid_MAGNET_instance;
  }
  function Aid_SLOW_getInstance() {
    static_init_1();
    return Aid_SLOW_instance;
  }
  var properties_initialized_Save_kt_xyscdd;
  function _init_properties_Save_kt__3e3icd() {
    if (!properties_initialized_Save_kt_xyscdd) {
      properties_initialized_Save_kt_xyscdd = true;
      // Inline function 'kotlin.intArrayOf' call
      REWARDS = new Int32Array([20, 50, 100]);
      // Inline function 'kotlin.intArrayOf' call
      POT_PRICES = new Int32Array([0, 120, 120, 200, 200, 300, 300, 450]);
      // Inline function 'kotlin.intArrayOf' call
      CORD_PRICES = new Int32Array([0, 80, 80, 120, 120, 180]);
      GIFTS = listOf_0([new Gift(30), new Gift(20, 1), new Gift(50), new Gift(30, 0, 1), new Gift(70), new Gift(40, 0, 0, 1), new Gift(120, 1, 1, 1)]);
    }
  }
  function f($this, a, b) {
    return a + (b - a) * $this.zl_1.dm();
  }
  function add_0($this, k, px, py, ax, ay, t, a, b, c, al, g, d, sp, turn, pz) {
    al = al === VOID ? 1.0 : al;
    g = g === VOID ? 0.0 : g;
    d = d === VOID ? 0.0 : d;
    sp = sp === VOID ? 0.0 : sp;
    turn = turn === VOID ? -99.0 : turn;
    pz = pz === VOID ? 0.75 : pz;
    var i = $this.yl_1;
    $this.yl_1 = ($this.yl_1 + 1 | 0) % $this.hl_1 | 0;
    $this.vl_1[i] = k;
    $this.il_1[i] = px;
    $this.jl_1[i] = py;
    $this.kl_1[i] = pz;
    $this.ll_1[i] = ax;
    $this.ml_1[i] = ay;
    $this.nl_1[i] = 0.0;
    $this.ol_1[i] = t;
    $this.pl_1[i] = a;
    $this.ql_1[i] = b;
    $this.rl_1[i] = c;
    $this.sl_1[i] = al;
    $this.wl_1[i] = g;
    $this.xl_1[i] = d;
    $this.tl_1[i] = turn > -9.0 ? turn : f($this, 0.0, 6.28);
    $this.ul_1[i] = sp;
  }
  function smoke($this, px, py, count, speed, size, c) {
    c = c === VOID ? 16777215 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.3, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 0, px, py, tmp, tmp$ret$3 * v, f($this, 0.35, 0.65), size * f($this, 0.4, 0.6), size * f($this, 0.9, 1.3), c, 0.9, -0.4, 3.2, f($this, -1.0, 1.0));
      }
       while (inductionVariable < count);
    return Unit_instance;
  }
  function stars($this, px, py, count, speed, size, c) {
    c = c === VOID ? 16766774 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.5, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 1, px, py, tmp, tmp$ret$3 * v + 1.0, f($this, 0.5, 0.85), size * f($this, 0.7, 1.1), 0.0, c, 1.0, 11.0, 1.4, f($this, -7.0, 7.0));
      }
       while (inductionVariable < count);
    return Unit_instance;
  }
  function petals($this, px, py, count, speed, up, c) {
    c = c === VOID ? -1 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var v = f($this, -1.0, 1.0) * speed;
        add_0($this, 7, px, py, v, f($this, 0.4, 1.1) * up, f($this, 1.1, 2.1), f($this, 0.13, 0.22), 0.1, c >= 0 ? c : get_BLOOMS()[$this.zl_1.em(get_BLOOMS().length)], 1.0, 7.0, 1.7, f($this, -6.0, 6.0));
      }
       while (inductionVariable < count);
    return Unit_instance;
  }
  function beads($this, px, py, count, speed, size, c) {
    c = c === VOID ? 7129343 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        var v = f($this, 0.4, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 10, px, py, tmp, tmp$ret$3 * v + 1.5, f($this, 0.4, 0.7), size * f($this, 0.6, 1.1), 0.02, c, 0.95, 15.0, 0.8, 0.0, 0.0);
      }
       while (inductionVariable < count);
    return Unit_instance;
  }
  function Companion_13() {
    this.fm_1 = 0;
    this.gm_1 = 1;
    this.hm_1 = 3;
    this.im_1 = 4;
    this.jm_1 = 7;
    this.km_1 = 8;
    this.lm_1 = 9;
    this.mm_1 = 10;
    this.nm_1 = 11;
  }
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  function Fx() {
    this.hl_1 = 420;
    this.il_1 = new Float32Array(this.hl_1);
    this.jl_1 = new Float32Array(this.hl_1);
    this.kl_1 = new Float32Array(this.hl_1);
    this.ll_1 = new Float32Array(this.hl_1);
    this.ml_1 = new Float32Array(this.hl_1);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.hl_1;
    var tmp_2 = new Float32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = 9.0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.nl_1 = tmp_2;
    var tmp_3 = this;
    var tmp_4 = 0;
    var tmp_5 = this.hl_1;
    var tmp_6 = new Float32Array(tmp_5);
    while (tmp_4 < tmp_5) {
      tmp_6[tmp_4] = 1.0;
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_3.ol_1 = tmp_6;
    this.pl_1 = new Float32Array(this.hl_1);
    this.ql_1 = new Float32Array(this.hl_1);
    this.rl_1 = new Int32Array(this.hl_1);
    this.sl_1 = new Float32Array(this.hl_1);
    this.tl_1 = new Float32Array(this.hl_1);
    this.ul_1 = new Float32Array(this.hl_1);
    this.vl_1 = new Int32Array(this.hl_1);
    this.wl_1 = new Float32Array(this.hl_1);
    this.xl_1 = new Float32Array(this.hl_1);
    this.yl_1 = 0;
    this.zl_1 = new SplittableRandom(new Long(7, 0));
    this.am_1 = 0.0;
    this.bm_1 = 0.0;
  }
  protoOf(Fx).om = function (q, bloom) {
    var inductionVariable = 0;
    var last = q.xe_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = q.se_1[i];
        var b = q.te_1[i];
        switch (q.re_1[i].p1_1) {
          case 0:
            add_0(this, 3, a, b, 0.0, 0.0, 0.16, 0.3, 0.95, 16774860);
            // Inline function 'kotlin.repeat' call

            var inductionVariable_0 = 0;
            if (inductionVariable_0 < 7)
              do {
                var index = inductionVariable_0;
                inductionVariable_0 = inductionVariable_0 + 1 | 0;
                var t = f(this, 0.0, 6.28);
                var v = f(this, 1.0, 4.0);
                // Inline function 'kotlin.math.cos' call
                var tmp = Math.cos(t) * v;
                // Inline function 'kotlin.math.sin' call
                var tmp$ret$3 = Math.sin(t);
                add_0(this, 9, a, b, tmp, tmp$ret$3 * v, f(this, 0.25, 0.45), 0.11, 0.04, 15254666, 1.0, 9.0, 1.0, f(this, -9.0, 9.0));
              }
               while (inductionVariable_0 < 7);
            break;
          case 3:
            petals(this, a, b, 5, 2.0, 3.0, 10147918);
            break;
          case 1:
            add_0(this, 4, a, b, 0.0, 0.0, 0.5, 0.5, 2.2, 16773542);
            stars(this, a, b, 10, 5.0, 0.32);
            petals(this, a, b, 12, 4.0, 8.0, bloom);
            smoke(this, a, b, 4, 1.8, 0.45, 16771538);
            var tmp_0 = this;
            // Inline function 'kotlin.math.max' call

            var a_0 = this.am_1;
            tmp_0.am_1 = Math.max(a_0, 0.05);
            break;
          case 2:
            add_0(this, 4, a, b, 0.0, 0.0, 0.35, 0.3, 1.1, 10478847);
            stars(this, a, b, 4, 3.0, 0.2, 12446719);
            break;
          case 4:
            // Inline function 'kotlin.repeat' call

            var inductionVariable_1 = 0;
            if (inductionVariable_1 < 7)
              do {
                var index_0 = inductionVariable_1;
                inductionVariable_1 = inductionVariable_1 + 1 | 0;
                add_0(this, 11, a + f(this, -0.4, 0.4), b + f(this, -0.4, 0.4), f(this, -1.2, 1.2), f(this, 0.2, 1.6), f(this, 0.7, 1.3), 0.12, 0.1, 16777215, 0.9, -0.3, 1.6, f(this, -2.0, 2.0));
              }
               while (inductionVariable_1 < 7);
            break;
          case 5:
            // Inline function 'kotlin.repeat' call

            var inductionVariable_2 = 0;
            if (inductionVariable_2 < 22)
              do {
                var index_1 = inductionVariable_2;
                inductionVariable_2 = inductionVariable_2 + 1 | 0;
                var t_0 = f(this, 0.0, 6.28);
                var v_0 = f(this, 1.5, 5.5);
                // Inline function 'kotlin.math.cos' call
                var tmp_1 = a + Math.cos(t_0) * 0.4;
                // Inline function 'kotlin.math.sin' call
                var tmp_2 = b + Math.sin(t_0) * 0.4;
                // Inline function 'kotlin.math.cos' call
                var tmp_3 = Math.cos(t_0) * v_0;
                // Inline function 'kotlin.math.sin' call
                var tmp$ret$12 = Math.sin(t_0);
                add_0(this, 11, tmp_1, tmp_2, tmp_3, tmp$ret$12 * v_0 + 0.6, f(this, 0.7, 1.5), 0.14, 0.1, 16777215, 0.95, 0.7, 2.6, f(this, -3.0, 3.0));
              }
               while (inductionVariable_2 < 22);
            break;
          case 6:
            add_0(this, 4, a, b, 0.0, 0.0, 0.32, 0.4, 1.5, 16777215, 0.8);
            stars(this, a, b, 5, 4.0, 0.22, 16771538);
            var tmp_4 = this;
            // Inline function 'kotlin.math.max' call

            var a_1 = this.am_1;
            tmp_4.am_1 = Math.max(a_1, 0.03);
            break;
          case 7:
            if (q.ue_1[i] > 2.0) {
              smoke(this, a, b, 3, 1.0, 0.28, 16049356);
            }

            break;
          case 8:
            var ux = q.ue_1[i];
            var uy = q.ve_1[i];
            // Inline function 'kotlin.math.atan2' call

            var t_1 = Math.atan2(uy, ux) - 1.5708;
            // Inline function 'kotlin.repeat' call

            var inductionVariable_3 = 0;
            if (inductionVariable_3 < 16)
              do {
                var index_2 = inductionVariable_3;
                inductionVariable_3 = inductionVariable_3 + 1 | 0;
                var s = f(this, -0.75, 0.75);
                var v_1 = f(this, 7.0, 13.0);
                add_0(this, 9, a + ux * 0.5 - uy * s, b + uy * 0.5 + ux * s, ux * v_1, uy * v_1, f(this, 0.3, 0.5), f(this, 0.3, 0.55), 0.7, 16777215, 0.75, 0.0, 1.8, 0.0, t_1);
              }
               while (inductionVariable_3 < 16);
            // Inline function 'kotlin.repeat' call

            var inductionVariable_4 = 0;
            if (inductionVariable_4 < 4)
              do {
                var index_3 = inductionVariable_4;
                inductionVariable_4 = inductionVariable_4 + 1 | 0;
                var s_0 = f(this, -0.4, 0.4);
                add_0(this, 7, a + ux * 0.6 - uy * s_0, b + uy * 0.6 + ux * s_0, ux * f(this, 5.0, 9.0), uy * f(this, 5.0, 9.0), 0.8, 0.13, 0.1, 13081599, 1.0, 2.0, 1.5, f(this, -9.0, 9.0));
              }
               while (inductionVariable_4 < 4);
            break;
          case 9:
            add_0(this, 4, a, b, 0.0, 0.0, 0.4, 0.3, 1.5, 13148796);
            smoke(this, a, b, 6, 2.2, 0.35, 13081716);
            // Inline function 'kotlin.repeat' call

            var inductionVariable_5 = 0;
            if (inductionVariable_5 < 6)
              do {
                var index_4 = inductionVariable_5;
                inductionVariable_5 = inductionVariable_5 + 1 | 0;
                add_0(this, 10, a, b, f(this, -3.0, 3.0), f(this, 1.0, 5.0), 0.6, 0.07, 0.05, 9067580, 1.0, 16.0, 0.5);
              }
               while (inductionVariable_5 < 6);
            break;
          case 10:
            smoke(this, a, b, 3, 1.0, 0.25);
            break;
          case 11:
          case 12:
            var c = q.re_1[i].equals(Cue_NIGHT_getInstance()) ? 12571391 : 16770442;
            add_0(this, 4, a, b, 0.0, 0.0, 0.7, 0.5, 9.0, c, 0.8);
            stars(this, a, b, 9, 4.5, 0.24, c);
            break;
          case 13:
            add_0(this, 4, a, b, 0.0, 0.0, 0.4, 0.25, 1.2, 12380671);
            beads(this, a, b, 11, 4.5, 0.12);
            stars(this, a, b, 3, 2.6, 0.22, 15005695);
            break;
          case 15:
            smoke(this, a, b, 6, 2.6, 0.4, 16769216);
            // Inline function 'kotlin.repeat' call

            var inductionVariable_6 = 0;
            if (inductionVariable_6 < 10)
              do {
                var index_5 = inductionVariable_6;
                inductionVariable_6 = inductionVariable_6 + 1 | 0;
                add_0(this, 10, a, b, f(this, -4.0, 4.0), f(this, 1.0, 6.0), 0.7, 0.09, 0.06, 14715446, 1.0, 16.0, 0.5);
              }
               while (inductionVariable_6 < 10);
            var tmp_5 = this;
            // Inline function 'kotlin.math.max' call

            var a_2 = this.am_1;
            tmp_5.am_1 = Math.max(a_2, 0.14);
            break;
          case 14:
            add_0(this, 3, a, b, 0.0, 0.0, 0.35, 0.8, 3.2, 16774860, 0.9);
            add_0(this, 4, a, b, 0.0, 0.0, 0.6, 0.4, 3.6, 16777215, 0.8);
            petals(this, a, b, 26, 5.0, 9.0, -1);
            stars(this, a, b, 12, 6.5, 0.36);
            break;
          case 21:
            this.bm_1 = 1.5;
            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).pm = function (dt) {
    var tmp = this;
    var tmp_0 = this.am_1;
    // Inline function 'kotlin.math.exp' call
    var x = -dt * 11.0;
    tmp.am_1 = tmp_0 * Math.exp(x);
    if (this.bm_1 > 0.0) {
      var was = this.bm_1;
      this.bm_1 = this.bm_1 - dt;
      if (!(numberToInt(was * 8) === numberToInt(this.bm_1 * 8))) {
        var a = f(this, -4.0, 4.0);
        var b = f(this, 6.0, 13.0);
        petals(this, a, b, 6, 3.0, 3.0);
        stars(this, a, b, 3, 3.0, 0.26);
      }
    }
    var inductionVariable = 0;
    var last = this.hl_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.nl_1[i] < this.ol_1[i]) {
          var _array__4zh2yp = this.nl_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
          // Inline function 'kotlin.math.exp' call
          var x_0 = -this.xl_1[i] * dt;
          var d = Math.exp(x_0);
          var _array__4zh2yp_0 = this.ll_1;
          _array__4zh2yp_0[i] = _array__4zh2yp_0[i] * d;
          this.ml_1[i] = this.ml_1[i] * d - this.wl_1[i] * dt;
          var _array__4zh2yp_1 = this.il_1;
          _array__4zh2yp_1[i] = _array__4zh2yp_1[i] + this.ll_1[i] * dt;
          var _array__4zh2yp_2 = this.jl_1;
          _array__4zh2yp_2[i] = _array__4zh2yp_2[i] + this.ml_1[i] * dt;
          var _array__4zh2yp_3 = this.tl_1;
          _array__4zh2yp_3[i] = _array__4zh2yp_3[i] + this.ul_1[i] * dt;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).qm = function (b) {
    var inductionVariable = 0;
    var last = this.hl_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.nl_1[i] < this.ol_1[i]) {
          var t = this.nl_1[i] / this.ol_1[i];
          var tmp;
          switch (this.vl_1[i]) {
            case 0:
              tmp = 1 - (1 - t) * (1 - t);
              break;
            case 1:
              tmp = t * t * t;
              break;
            case 7:
            case 10:
            case 11:
              // Inline function 'kotlin.math.max' call

              var b_0 = t * 4 - 3;
              tmp = Math.max(0.0, b_0);
              break;
            default:
              tmp = 1 - (1 - t) * (1 - t) * (1 - t);
              break;
          }
          var grow = tmp;
          var s = this.pl_1[i] + (this.ql_1[i] - this.pl_1[i]) * grow;
          var tmp_0 = this.sl_1[i];
          var tmp_1;
          switch (this.vl_1[i]) {
            case 0:
              // Inline function 'kotlin.math.min' call

              var b_1 = (1 - t) * 1.6;
              tmp_1 = 0.7 * Math.min(1.0, b_1);
              break;
            case 3:
              tmp_1 = 1 - t;
              break;
            case 4:
              tmp_1 = 1 - t * t;
              break;
            case 9:
              // Inline function 'kotlin.math.min' call

              var b_2 = t * 8;
              tmp_1 = Math.min(1.0, b_2) * (1 - t);
              break;
            default:
              // Inline function 'kotlin.math.min' call

              var b_3 = (1 - t) * 5;
              tmp_1 = Math.min(1.0, b_3);
              break;
          }
          var a = tmp_0 * tmp_1;
          b.wm(this.il_1[i], this.jl_1[i], this.kl_1[i], s, red(this.rl_1[i]), green(this.rl_1[i]), blue(this.rl_1[i]), a, this.tl_1[i], this.vl_1[i] === 11 ? 3 : this.vl_1[i], t, this.nl_1[i] * 8.0 + i);
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).h3 = function () {
    fill_0(this.nl_1, 9.0);
    this.am_1 = 0.0;
    this.bm_1 = 0.0;
  };
  function Glyphs() {
    this.xm_1 = 10;
    this.ym_1 = 11;
    this.zm_1 = 12;
    this.an_1 = 13;
    this.bn_1 = 14;
    this.cn_1 = 15;
    this.dn_1 = 16;
    this.en_1 = 17;
    this.fn_1 = 18;
    this.gn_1 = 24;
    this.hn_1 = 0.4883;
    this.in_1 = 0.125;
    this.jn_1 = 9.765625E-4;
  }
  protoOf(Glyphs).kn = function (b, i, x, y, z, size, color, alpha, ox, oy, ground) {
    var u = (i % 8 | 0) * 0.125;
    var v = (i / 8 | 0) * 0.125;
    b.ln(x, y, z, ground ? 1.0 : 0.0, ox, oy, size, size, u + 9.765625E-4, v + 9.765625E-4, u + 0.125 - 9.765625E-4, v + 0.125 - 9.765625E-4, red(color), green(color), blue(color), alpha);
  };
  protoOf(Glyphs).mn = function (b, i, x, y, z, size, color, alpha, ox, oy, ground, $super) {
    color = color === VOID ? 16777215 : color;
    alpha = alpha === VOID ? 1.0 : alpha;
    ox = ox === VOID ? 0.0 : ox;
    oy = oy === VOID ? 0.0 : oy;
    ground = ground === VOID ? false : ground;
    var tmp;
    if ($super === VOID) {
      this.kn(b, i, x, y, z, size, color, alpha, ox, oy, ground);
      tmp = Unit_instance;
    } else {
      tmp = $super.kn.call(this, b, i, x, y, z, size, color, alpha, ox, oy, ground);
    }
    return tmp;
  };
  var Glyphs_instance;
  function Glyphs_getInstance() {
    return Glyphs_instance;
  }
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    Blend_NONE_instance = new Blend('NONE', 0);
    Blend_ALPHA_instance = new Blend('ALPHA', 1);
    Blend_PREMULTIPLIED_instance = new Blend('PREMULTIPLIED', 2);
  }
  var Blend_NONE_instance;
  var Blend_ALPHA_instance;
  var Blend_PREMULTIPLIED_instance;
  function Blend(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    Cull_NONE_instance = new Cull('NONE', 0);
    Cull_BACK_instance = new Cull('BACK', 1);
    Cull_FRONT_instance = new Cull('FRONT', 2);
  }
  var Cull_NONE_instance;
  var Cull_BACK_instance;
  var Cull_FRONT_instance;
  function Cull(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Batch(shape, shadow) {
    shadow = shadow === VOID ? null : shadow;
    this.rm_1 = shape;
    this.sm_1 = shadow;
    this.tm_1 = new Float32Array(512);
    this.um_1 = 0;
    this.vm_1 = 0;
  }
  protoOf(Batch).ln = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3) {
    if (imul(this.um_1, 16) === this.tm_1.length)
      this.tm_1 = copyOf_1(this.tm_1, imul(this.tm_1.length, 2));
    var d = this.tm_1;
    var _unary__edvuaz = this.um_1;
    this.um_1 = _unary__edvuaz + 1 | 0;
    var o = imul(_unary__edvuaz, 16);
    d[o] = x;
    d[o + 1 | 0] = y;
    d[o + 2 | 0] = z;
    d[o + 3 | 0] = yaw;
    d[o + 4 | 0] = scale;
    d[o + 5 | 0] = pitch;
    d[o + 6 | 0] = roll;
    d[o + 7 | 0] = squash;
    d[o + 8 | 0] = r;
    d[o + 9 | 0] = g;
    d[o + 10 | 0] = b;
    d[o + 11 | 0] = glow;
    d[o + 12 | 0] = p0;
    d[o + 13 | 0] = p1;
    d[o + 14 | 0] = p2;
    d[o + 15 | 0] = p3;
  };
  protoOf(Batch).wm = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3, $super) {
    scale = scale === VOID ? 1.0 : scale;
    pitch = pitch === VOID ? 0.0 : pitch;
    roll = roll === VOID ? 0.0 : roll;
    squash = squash === VOID ? 0.0 : squash;
    r = r === VOID ? 1.0 : r;
    g = g === VOID ? 1.0 : g;
    b = b === VOID ? 1.0 : b;
    glow = glow === VOID ? 0.0 : glow;
    p0 = p0 === VOID ? 0.0 : p0;
    p1 = p1 === VOID ? 0.0 : p1;
    p2 = p2 === VOID ? 0.0 : p2;
    p3 = p3 === VOID ? 0.0 : p3;
    var tmp;
    if ($super === VOID) {
      this.ln(x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
      tmp = Unit_instance;
    } else {
      tmp = $super.ln.call(this, x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
    }
    return tmp;
  };
  function Program(gpu, vs, fs) {
    this.nn_1 = gpu;
    this.on_1 = this.nn_1.qn(vs, fs);
    this.pn_1 = HashMap_init_$Create$();
  }
  protoOf(Program).rn = function () {
    return this.nn_1.sn(this.on_1);
  };
  protoOf(Program).ej = function (n) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.pn_1;
    var value = this_0.m1(n);
    var tmp;
    if (value == null) {
      var answer = this.nn_1.tn(this.on_1, n);
      this_0.a3(n, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  };
  function int_0($this, b, o) {
    return b[o] & 255 | (b[o + 1 | 0] & 255) << 8 | (b[o + 2 | 0] & 255) << 16 | b[o + 3 | 0] << 24;
  }
  function Companion_14() {
    this.un_1 = 24;
  }
  protoOf(Companion_14).vn = function (gpu, b) {
    return new Shape(gpu, b, int_0(this, b, 4), int_0(this, b, 8));
  };
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Shape(gpu, data, vertices, indices) {
    this.wn_1 = gpu;
    this.xn_1 = indices;
    this.yn_1 = this.wn_1.zn(data, 12, imul(vertices, 24), 12 + imul(vertices, 24) | 0, imul(this.xn_1, 2));
  }
  function M4() {
  }
  protoOf(M4).ao = function (o, a, b) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var r = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            o[imul(c, 4) + r | 0] = a[r] * b[imul(c, 4)] + a[4 + r | 0] * b[imul(c, 4) + 1 | 0] + a[8 + r | 0] * b[imul(c, 4) + 2 | 0] + a[12 + r | 0] * b[imul(c, 4) + 3 | 0];
          }
           while (inductionVariable_0 <= 3);
      }
       while (inductionVariable <= 3);
  };
  protoOf(M4).bo = function (o, ex, ey, ez, tx, ty, tz, ux, uy, uz) {
    var fx = tx - ex;
    var fy = ty - ey;
    var fz = tz - ez;
    // Inline function 'kotlin.math.sqrt' call
    var x = fx * fx + fy * fy + fz * fz;
    var l = 1 / Math.sqrt(x);
    fx = fx * l;
    fy = fy * l;
    fz = fz * l;
    var sx = fy * uz - fz * uy;
    var sy = fz * ux - fx * uz;
    var sz = fx * uy - fy * ux;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = sx * sx + sy * sy + sz * sz;
    var k = 1 / Math.sqrt(x_0);
    sx = sx * k;
    sy = sy * k;
    sz = sz * k;
    var vx = sy * fz - sz * fy;
    var vy = sz * fx - sx * fz;
    var vz = sx * fy - sy * fx;
    o[0] = sx;
    o[1] = vx;
    o[2] = -fx;
    o[3] = 0.0;
    o[4] = sy;
    o[5] = vy;
    o[6] = -fy;
    o[7] = 0.0;
    o[8] = sz;
    o[9] = vz;
    o[10] = -fz;
    o[11] = 0.0;
    o[12] = -(sx * ex + sy * ey + sz * ez);
    o[13] = -(vx * ex + vy * ey + vz * ez);
    o[14] = fx * ex + fy * ey + fz * ez;
    o[15] = 1.0;
  };
  protoOf(M4).co = function (o, fovDegrees, aspect, near, far) {
    fill_0(o, 0.0);
    // Inline function 'kotlin.math.tan' call
    var x = fovDegrees * 3.1415927 / 360;
    var f = 1 / Math.tan(x);
    o[0] = f / aspect;
    o[5] = f;
    o[10] = (far + near) / (near - far);
    o[11] = -1.0;
    o[14] = 2 * far * near / (near - far);
  };
  protoOf(M4).do = function (o, l, r, b, t, near, far) {
    fill_0(o, 0.0);
    o[0] = 2 / (r - l);
    o[5] = 2 / (t - b);
    o[10] = -2 / (far - near);
    o[12] = -(r + l) / (r - l);
    o[13] = -(t + b) / (t - b);
    o[14] = -(far + near) / (far - near);
    o[15] = 1.0;
  };
  var M4_instance;
  function M4_getInstance() {
    return M4_instance;
  }
  function Blend_NONE_getInstance() {
    static_init_2();
    return Blend_NONE_instance;
  }
  function Blend_ALPHA_getInstance() {
    static_init_2();
    return Blend_ALPHA_instance;
  }
  function Blend_PREMULTIPLIED_getInstance() {
    static_init_2();
    return Blend_PREMULTIPLIED_instance;
  }
  function Cull_NONE_getInstance() {
    static_init_3();
    return Cull_NONE_instance;
  }
  function Cull_FRONT_getInstance() {
    static_init_3();
    return Cull_FRONT_instance;
  }
  function get_BLOOMS() {
    _init_properties_Look_kt__3w9ku7();
    return BLOOMS;
  }
  var BLOOMS;
  function get_LOOKS() {
    _init_properties_Look_kt__3w9ku7();
    return LOOKS;
  }
  var LOOKS;
  function get_POTS() {
    _init_properties_Look_kt__3w9ku7();
    return POTS;
  }
  var POTS;
  function get_CORDS() {
    _init_properties_Look_kt__3w9ku7();
    return CORDS;
  }
  var CORDS;
  function Look(sun, sky, earth, dye, dye2, shade) {
    this.eo_1 = sun;
    this.fo_1 = sky;
    this.go_1 = earth;
    this.ho_1 = dye;
    this.io_1 = dye2;
    this.jo_1 = shade;
  }
  function red(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 16 & 255) / 255.0;
  }
  function green(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 8 & 255) / 255.0;
  }
  function blue(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 & 255) / 255.0;
  }
  var properties_initialized_Look_kt_8s0e2n;
  function _init_properties_Look_kt__3w9ku7() {
    if (!properties_initialized_Look_kt_8s0e2n) {
      properties_initialized_Look_kt_8s0e2n = true;
      // Inline function 'kotlin.intArrayOf' call
      BLOOMS = new Int32Array([16740259, 16756794, 11893759, 16739159, 6272767, 16773621, 16747472, 16767050]);
      LOOKS = listOf_0([new Look(16773592, 12572916, 9345650, 14263654, 15781784, 0.8), new Look(16774882, 13625058, 8822922, 14856304, 16178606, 0.5), new Look(16773328, 12573951, 9480312, 14261850, 15913114, 0.3), new Look(16768944, 11051192, 9071188, 15121536, 16442036, 0.95), new Look(16769720, 14994872, 10122832, 14724718, 16308388, 0.85), new Look(14476543, 10004708, 6055064, 14862490, 16773324, 1.0)]);
      // Inline function 'kotlin.intArrayOf' call
      POTS = new Int32Array([14842444, 5616880, 5623714, 16761407, 16748464, 11439346, 16248022, 5202616]);
      // Inline function 'kotlin.intArrayOf' call
      CORDS = new Int32Array([0, 0, 16734830, 16774384, 4165119, 15398143, 4178554, 16773258, 16744132, 10513407, 15775292, 7226150]);
    }
  }
  function get_MESHES() {
    _init_properties_Scene_kt__amsuee();
    return MESHES;
  }
  var MESHES;
  function _get_parts__cy9fyn($this) {
    var tmp = $this.nb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('parts');
    }
  }
  function _get_signs__bexdc5($this) {
    var tmp = $this.ob_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('signs');
    }
  }
  function _get_cords__iw5qn8($this) {
    var tmp = $this.pb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('cords');
    }
  }
  function _get_all__e6589c($this) {
    var tmp = $this.qb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('all');
    }
  }
  function _get_body__d4fd9l($this) {
    var tmp = $this.rb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('body');
    }
  }
  function _get_bodyShadow__pqk0vd($this) {
    var tmp = $this.sb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('bodyShadow');
    }
  }
  function _get_rope__dd8b6h($this) {
    var tmp = $this.tb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('rope');
    }
  }
  function _get_ropeShadow__zbv4yv($this) {
    var tmp = $this.ub_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('ropeShadow');
    }
  }
  function _get_back__d46edg($this) {
    var tmp = $this.vb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('back');
    }
  }
  function _get_part__dbvu0o($this) {
    var tmp = $this.wb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('part');
    }
  }
  function _get_glyph__h1hxaz($this) {
    var tmp = $this.xb_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('glyph');
    }
  }
  function place($this, x, y, d, sx, sy) {
    sx = sx === VOID ? 0.0 : sx;
    sy = sy === VOID ? 0.0 : sy;
    $this.gc_1[0] = x + sx;
    $this.gc_1[1] = y + d * 0.045 + sy;
    $this.gc_1[2] = d;
    M4_instance.bo($this.ac_1, $this.gc_1[0], $this.gc_1[1], $this.gc_1[2], x, y, 0.0, 0.0, 1.0, 0.0);
    M4_instance.co($this.bc_1, 24.0, $this.cb_1 / $this.db_1, d * 0.6, d * 1.5);
    M4_instance.ao($this.cc_1, $this.bc_1, $this.ac_1);
  }
  function toScreen($this, x, y, z) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.qc_1[i] = $this.cc_1[i] * x + $this.cc_1[4 + i | 0] * y + $this.cc_1[8 + i | 0] * z + $this.cc_1[12 + i | 0];
      }
       while (inductionVariable <= 3);
    $this.qc_1[0] = ($this.qc_1[0] / $this.qc_1[3] * 0.5 + 0.5) * $this.cb_1;
    $this.qc_1[1] = (0.5 - $this.qc_1[1] / $this.qc_1[3] * 0.5) * $this.db_1;
  }
  function aim($this) {
    if ($this.cb_1 <= 1 || $this.jb_1 - $this.hb_1 < 9 || $this.kb_1 - $this.ib_1 < 9)
      return Unit_instance;
    var f = $this.pc_1;
    var x = (f[0] + f[2]) / 2;
    var y = (f[1] + f[3]) / 2;
    var d = 40.0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 20)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        place($this, x, y, d);
        var x0 = 1.0E9;
        var x1 = -1.0E9;
        var y0 = 1.0E9;
        var y1 = -1.0E9;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var i = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            toScreen($this, (i % 2 | 0) === 0 ? f[0] : f[2], i < 2 ? f[1] : f[3], 0.0);
            var tmp0 = x0;
            // Inline function 'kotlin.math.min' call
            var b = $this.qc_1[0];
            x0 = Math.min(tmp0, b);
            var tmp0_0 = x1;
            // Inline function 'kotlin.math.max' call
            var b_0 = $this.qc_1[0];
            x1 = Math.max(tmp0_0, b_0);
            var tmp0_1 = y0;
            // Inline function 'kotlin.math.min' call
            var b_1 = $this.qc_1[1];
            y0 = Math.min(tmp0_1, b_1);
            var tmp0_2 = y1;
            // Inline function 'kotlin.math.max' call
            var b_2 = $this.qc_1[1];
            y1 = Math.max(tmp0_2, b_2);
          }
           while (inductionVariable_0 <= 3);
        var tmp0_3 = (x1 - x0) / ($this.jb_1 - $this.hb_1);
        // Inline function 'kotlin.math.max' call
        var b_3 = (y1 - y0) / ($this.kb_1 - $this.ib_1);
        var k = Math.max(tmp0_3, b_3);
        d = d * (1 + (k - 1) * 0.85);
        var tmp = 2 * d;
        // Inline function 'kotlin.math.tan' call
        var x_0 = 24.0 * 0.017453292 / 2;
        var unit = tmp * Math.tan(x_0) / $this.db_1;
        x = x + ((x0 + x1) / 2 - ($this.hb_1 + $this.jb_1) / 2) * unit;
        y = y - ((y0 + y1) / 2 - ($this.ib_1 + $this.kb_1) / 2) * unit;
      }
       while (inductionVariable < 20);
    $this.lc_1 = x;
    $this.mc_1 = y;
    $this.nc_1 = d;
    if ($this.oc_1) {
      $this.oc_1 = false;
      $this.ic_1 = x;
      $this.jc_1 = y;
      $this.kc_1 = d;
    }
  }
  function b($this, n) {
    return getValue($this.mb_1, n);
  }
  function on($this, n, x, y, roll, ox, oy, oz, scale, turn, squash, bodyScale, r, g, bl, glow, stretch) {
    scale = scale === VOID ? 1.0 : scale;
    turn = turn === VOID ? 0.0 : turn;
    squash = squash === VOID ? 0.0 : squash;
    bodyScale = bodyScale === VOID ? 1.0 : bodyScale;
    r = r === VOID ? 1.0 : r;
    g = g === VOID ? 1.0 : g;
    bl = bl === VOID ? 1.0 : bl;
    glow = glow === VOID ? 0.0 : glow;
    stretch = stretch === VOID ? 0.0 : stretch;
    // Inline function 'kotlin.math.cos' call
    var c = Math.cos(roll);
    // Inline function 'kotlin.math.sin' call
    var s = Math.sin(roll);
    b($this, n).wm(x + (ox * c - oy * s) * bodyScale, y + (ox * s + oy * c) * bodyScale, oz * bodyScale, 0.0, scale * bodyScale, 0.0, roll + turn, squash, r, g, bl, glow, VOID, VOID, stretch);
  }
  function follow($this, i, goal, dt, speed) {
    speed = speed === VOID ? 9.0 : speed;
    var _array__4zh2yp = $this.vc_1;
    var tmp = _array__4zh2yp[i];
    var tmp_0 = goal - $this.vc_1[i];
    // Inline function 'kotlin.math.min' call
    var b = dt * speed;
    _array__4zh2yp[i] = tmp + tmp_0 * Math.min(1.0, b);
  }
  function blink($this, seed) {
    var t = ($this.eb_1 + seed) % 3.7;
    var tmp;
    if (t < 0.13) {
      // Inline function 'kotlin.math.sin' call
      var x = t / 0.13 * 3.1416;
      tmp = Math.sin(x);
    } else {
      tmp = 0.0;
    }
    return tmp;
  }
  function ease($this, t) {
    var u = coerceIn_0(t, 0.0, 1.0);
    return u * u * (3 - 2 * u);
  }
  function pop($this, t) {
    if (t <= 0)
      return 0.0;
    if (t >= 1)
      return 1.0;
    var u = t - 1;
    return 1 + 2.4 * u * u * u + 1.4 * u * u;
  }
  function paint($this, new_0) {
    var t = $this.cb_1 < $this.db_1 * 0.8;
    if (!new_0 && t === $this.xc_1)
      return Unit_instance;
    $this.xc_1 = t;
    $this.oa_1.ko((t ? 'tall' : 'wide') + $this.ua_1);
    $this.gb_1 = 0.0;
  }
  function hang($this) {
    paint($this, false);
    var far = $this.kc_1 - -1.15;
    // Inline function 'kotlin.math.tan' call
    var x = 24.0 * 0.017453292 / 2;
    var hy = far * Math.tan(x) * 1.025;
    var hx = hy * $this.cb_1 / $this.db_1;
    var a = $this.xc_1 ? 0.5231 : 1.2533;
    var rx = hy * a;
    var ry = hy;
    if (rx > hx) {
      // Inline function 'kotlin.math.max' call
      var b = rx * 0.88;
      rx = Math.max(hx, b);
    } else {
      rx = hx;
      // Inline function 'kotlin.math.max' call
      var b_0 = hx / a * 0.88;
      ry = Math.max(hy, b_0);
    }
    $this.wc_1[0] = $this.ic_1;
    $this.wc_1[1] = $this.jc_1 + 0.045 * -1.15 - hy + ry;
    $this.wc_1[2] = rx;
    $this.wc_1[3] = ry;
  }
  function fill_2($this, p, dt) {
    var shot = $this.yc_1;
    if (!(shot == null)) {
      $this.eb_1 = 0.0;
      shot($this);
      return Unit_instance;
    }
    var w = p.ed_1;
    var l = p.cd_1;
    var won = p.hd_1.equals(Phase_WON_getInstance_0());
    var lost = p.hd_1.equals(Phase_LOST_getInstance_0());
    var calm = $this.eb_1 * 2.0;
    var inductionVariable = 0;
    var last = l.ha_1.i() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        thing($this, p, i, l.ha_1.o(i));
      }
       while (inductionVariable <= last);
    var _iterator__ex2g4s = p.gd_1.f();
    while (_iterator__ex2g4s.g()) {
      var r = _iterator__ex2g4s.h();
      cord($this, r);
    }
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 2)
      $l$loop: do {
        var k = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var t = p.xd_1[k];
        var dx = l.ia_1[imul(2, k)];
        var dy = l.ia_1[imul(2, k) + 1 | 0];
        if (dx < -50 || t >= 1.0)
          continue $l$loop;
        if (t > 0) {
          var m = w.sf_1 ? t * (2 - t) : 0.0;
          b($this, 'drop').wm(dx + (p.jd_1 - dx) * m, dy + (p.kd_1 - dy) * m + t * 0.5 * (1 - m), 0.3, $this.eb_1 * 9.0, (1 - t * t) * 1.15);
        } else {
          // Inline function 'kotlin.math.sin' call
          var x = calm * 1.7 + k * 2.0;
          var q = 1 + 0.04 * Math.sin(x);
          var tmp = _get_parts__cy9fyn($this);
          var tmp_0 = -0.35;
          // Inline function 'kotlin.math.sin' call
          var x_0 = calm + k;
          var tmp$ret$1 = Math.sin(x_0);
          tmp.wm(dx, dy, tmp_0, 0.62 + 0.05 * tmp$ret$1, 0.62, 0.88, 1.0, 0.5, 0.0, 5.0);
          var tmp_1 = b($this, 'drop');
          // Inline function 'kotlin.math.sin' call
          var x_1 = calm + k * 1.9;
          var tmp_2 = dy + 0.06 * Math.sin(x_1);
          // Inline function 'kotlin.math.sin' call
          var x_2 = calm * 0.8 + k;
          var tmp$ret$3 = Math.sin(x_2);
          tmp_1.wm(dx, tmp_2, 0.1, 0.35 * tmp$ret$3, 0.98, VOID, VOID, q - 1);
        }
      }
       while (inductionVariable_0 <= 2);
    pot($this, p, dt, won, lost);
    if (w.sf_1 && !won && !lost) {
      var tmp_3 = _get_parts__cy9fyn($this);
      var tmp_4 = p.jd_1;
      var tmp_5 = p.kd_1;
      var tmp_6 = -0.3;
      var tmp_7 = 2.3;
      // Inline function 'kotlin.math.sin' call
      var x_3 = $this.eb_1 * 4.0;
      var tmp$ret$4 = Math.sin(x_3);
      tmp_3.wm(tmp_4, tmp_5, tmp_6, tmp_7 * (1 + 0.03 * tmp$ret$4), 0.62, 0.88, 1.0, 0.7, $this.eb_1 * 0.5, 8.0, 24.0);
    }
    if (!(lost && w.lo() === 2 && p.nd_1 > 0.12)) {
      seed($this, p, dt, won, lost);
    }
    var j = 0;
    while (j < $this.bb_1 && $this.eb_1 - $this.ab_1[imul(3, j) + 2 | 0] > 0.22) {
      j = j + 1 | 0;
    }
    if (j > 0) {
      var tmp0 = $this.ab_1;
      var tmp2 = $this.ab_1;
      var tmp6 = imul(3, j);
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = imul(3, $this.bb_1);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_8 = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_8, tmp2, 0, tmp6, endIndex);
      $this.bb_1 = $this.bb_1 - j | 0;
    }
    var inductionVariable_1 = 1;
    var last_0 = $this.bb_1;
    if (inductionVariable_1 < last_0)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var x0 = $this.ab_1[imul(3, i_0) - 3 | 0];
        var y0 = $this.ab_1[imul(3, i_0) - 2 | 0];
        var x1 = $this.ab_1[imul(3, i_0)];
        var y1 = $this.ab_1[imul(3, i_0) + 1 | 0];
        var tmp0_0 = x1 - x0;
        // Inline function 'kotlin.math.hypot' call
        var y = y1 - y0;
        var d = hypot(tmp0_0, y);
        if (d > 0.02) {
          var a = 1 - ($this.eb_1 - $this.ab_1[imul(3, i_0) + 2 | 0]) / 0.22;
          var tmp_9 = _get_parts__cy9fyn($this);
          var tmp_10 = (x0 + x1) / 2;
          var tmp_11 = (y0 + y1) / 2;
          var tmp_12 = d * 0.72;
          var tmp_13 = a * 0.9;
          var tmp0_1 = y1 - y0;
          // Inline function 'kotlin.math.atan2' call
          var x_4 = x1 - x0;
          var tmp$ret$11 = Math.atan2(tmp0_1, x_4);
          tmp_9.wm(tmp_10, tmp_11, 0.85, tmp_12, 1.0, 1.0, 1.0, tmp_13, tmp$ret$11 - 1.5708, 9.0);
        }
      }
       while (inductionVariable_1 < last_0);
    if (p.ne_1 >= 0) {
      hand_0($this, p, p.ne_1);
    }
    air($this);
    $this.wa_1.qm(_get_parts__cy9fyn($this));
  }
  function seed($this, p, dt, won, lost) {
    var w = p.ed_1;
    var x = p.jd_1;
    var y = p.kd_1;
    var s = 1.0;
    var vx = w.mo();
    var vy = w.no();
    // Inline function 'kotlin.math.hypot' call
    var v = hypot(vx, vy);
    var roll = p.ud_1;
    var q = coerceAtMost_1(v * v * 0.0011, 0.14);
    if (won) {
      var t = ease($this, p.nd_1 / 0.22);
      x = x + (p.cd_1.ja_1 - x) * t;
      y = y + (p.cd_1.ka_1 - 0.32 - y) * t;
      s = 1 - 0.35 * t;
      q = 0.0;
      if (p.nd_1 > 0.3)
        return Unit_instance;
    }
    var tmp0 = get_indices(w.of_1);
    var tmp$ret$1;
    $l$block: {
      // Inline function 'kotlin.collections.maxOfOrNull' call
      var iterator = tmp0.f();
      if (!iterator.g()) {
        tmp$ret$1 = null;
        break $l$block;
      }
      var it = iterator.h();
      var tmp;
      if (w.of_1.o(it).oo_1.equals(Kind_HOLE_getInstance())) {
        // Inline function 'kotlin.math.max' call
        var b_0 = p.wd_1[it] - 0.4;
        tmp = Math.max(0.0, b_0) / 0.6;
      } else {
        tmp = 0.0;
      }
      var maxValue = tmp;
      while (iterator.g()) {
        var it_0 = iterator.h();
        var tmp_0;
        if (w.of_1.o(it_0).oo_1.equals(Kind_HOLE_getInstance())) {
          // Inline function 'kotlin.math.max' call
          var b_1 = p.wd_1[it_0] - 0.4;
          tmp_0 = Math.max(0.0, b_1) / 0.6;
        } else {
          tmp_0 = 0.0;
        }
        var v_0 = tmp_0;
        // Inline function 'kotlin.comparisons.maxOf' call
        var a = maxValue;
        maxValue = Math.max(a, v_0);
      }
      tmp$ret$1 = maxValue;
    }
    var tmp0_elvis_lhs = tmp$ret$1;
    var warp = tmp0_elvis_lhs == null ? 0.0 : tmp0_elvis_lhs;
    s = s * (1 - 0.7 * warp);
    var tmp_1;
    if (v < 1.2) {
      var tmp0_0 = p.gd_1;
      var tmp$ret$7;
      $l$block_1: {
        // Inline function 'kotlin.collections.any' call
        var tmp_2;
        if (isInterface(tmp0_0, Collection)) {
          tmp_2 = tmp0_0.p();
        } else {
          tmp_2 = false;
        }
        if (tmp_2) {
          tmp$ret$7 = false;
          break $l$block_1;
        }
        var _iterator__ex2g4s = tmp0_0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.jf_1 < 0) {
            tmp$ret$7 = true;
            break $l$block_1;
          }
        }
        tmp$ret$7 = false;
      }
      tmp_1 = tmp$ret$7;
    } else {
      tmp_1 = false;
    }
    var still = tmp_1;
    var dx = p.cd_1.ja_1 - x;
    var dy = p.cd_1.ka_1 - y;
    // Inline function 'kotlin.math.hypot' call
    var near = hypot(dx, dy);
    follow($this, 0, v > 1.4 ? vx / (v + 1) : dx / (near + 1.0) * 0.8, dt);
    follow($this, 1, v > 1.4 ? vy / (v + 1) : dy / (near + 1.0) * 0.8, dt);
    var scared = !won && (v > 8.5 && vy < 0 || lost);
    follow($this, 2, scared ? 1.0 : near < 2.6 && !still ? 0.7 : 0.0, dt, 14.0);
    var tmp_3;
    // Inline function 'kotlin.math.abs' call
    var tmp_4 = Math.abs(vy);
    // Inline function 'kotlin.math.abs' call
    if (tmp_4 > Math.abs(vx)) {
      tmp_3 = q;
    } else {
      tmp_3 = -q * 0.6;
    }
    var sq = tmp_3;
    var tmp_5;
    if (still) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = $this.eb_1 * 3.0;
      tmp_5 = 0.012 * Math.sin(x_0);
    } else {
      tmp_5 = 0.0;
    }
    var breathe = tmp_5;
    b($this, 'seed').wm(x, y, 0.0, 0.0, s, 0.0, roll, sq + breathe);
    on($this, 'face', x, y, roll, 0.0, 0.0, 0.0, VOID, VOID, sq + breathe, s);
    // Inline function 'kotlin.math.cos' call
    var x_1 = -roll;
    var c = Math.cos(x_1);
    // Inline function 'kotlin.math.sin' call
    var x_2 = -roll;
    var n = Math.sin(x_2);
    var lx = $this.vc_1[0] * c - $this.vc_1[1] * n;
    var ly = $this.vc_1[0] * n + $this.vc_1[1] * c;
    var wide = 1 + 0.22 * $this.vc_1[2];
    var lid = blink($this, 0.4);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var k = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var ex = k * 0.118;
      on($this, 'eye', x, y, roll, ex, 0.035, 0.392, wide, VOID, sq, s);
      on($this, 'pupil', x, y, roll, ex + lx * 0.036 - k * 0.006, 0.035 + ly * 0.042, 0.43, 1.02 + 0.1 * $this.vc_1[2], VOID, sq, s);
      if (lid > 0.05) {
        on($this, 'lid', x, y, roll, ex, 0.035 + 0.11 * (1 - lid), 0.402, wide * 1.02, VOID, sq, s, 0.96, 0.74, 0.46, VOID, -0.25);
      }
    }
    if ($this.vc_1[2] > 0.35) {
      on($this, 'mouth', x, y, roll, 0.0, -0.135, 0.405, 0.55 + 0.45 * $this.vc_1[2], VOID, sq, s);
    } else {
      on($this, 'smile', x, y, roll, 0.0, -0.135, 0.418, 0.9, VOID, sq, s);
    }
    // Inline function 'kotlin.math.cos' call
    var tmp_6 = vx * Math.cos(roll);
    // Inline function 'kotlin.math.sin' call
    var tmp$ret$17 = Math.sin(roll);
    var tmp_7 = coerceIn_0(-(tmp_6 + vy * tmp$ret$17) * 0.05, -0.9, 0.9);
    // Inline function 'kotlin.math.sin' call
    var x_3 = $this.eb_1 * 3.1;
    var flap = tmp_7 + 0.06 * Math.sin(x_3);
    var push = coerceIn_0(vy * 0.035, -0.45, 0.45);
    on($this, 'sprout', x, y, roll, 0.0, 0.41, 0.0, 1.18, -flap * 0.6, VOID, s, VOID, VOID, VOID, VOID, -push);
    if (w.wo() >= 0) {
      var tmp0_1 = p.wd_1;
      // Inline function 'kotlin.collections.getOrElse' call
      var index = w.wo();
      var tmp_8;
      if (0 <= index ? index <= (tmp0_1.length - 1 | 0) : false) {
        tmp_8 = tmp0_1[index];
      } else {
        tmp_8 = 0.0;
      }
      var o = tmp_8;
      var tmp_9 = b($this, 'fluff');
      var tmp_10 = x;
      var tmp_11 = y;
      var tmp_12 = $this.eb_1 * 0.35;
      var tmp_13 = 1.24 + 0.12 * o;
      // Inline function 'kotlin.math.sin' call
      var x_4 = $this.eb_1 * 2.3;
      var tmp_14 = tmp_13 + 0.02 * Math.sin(x_4);
      // Inline function 'kotlin.math.sin' call
      var x_5 = $this.eb_1 * 0.7;
      var tmp_15 = 0.15 * Math.sin(x_5);
      // Inline function 'kotlin.math.sin' call
      var x_6 = $this.eb_1 * 0.9;
      var tmp$ret$23 = Math.sin(x_6);
      tmp_9.wm(tmp_10, tmp_11, 0.0, tmp_12, tmp_14, tmp_15, 0.12 * tmp$ret$23);
    }
  }
  function pot($this, p, dt, won, lost) {
    var x = p.cd_1.ja_1;
    var y = p.cd_1.ka_1;
    if (x < -50)
      return Unit_instance;
    var tmp0 = p.jd_1 - x;
    // Inline function 'kotlin.math.hypot' call
    var y_0 = p.kd_1 - y;
    var near = hypot(tmp0, y_0);
    var dx = p.jd_1 - x;
    var dy = p.kd_1 - (y - 0.6);
    // Inline function 'kotlin.math.hypot' call
    var d = hypot(dx, dy) + 0.8;
    follow($this, 3, won ? 0.0 : dx / d, dt);
    follow($this, 4, won ? 0.55 : lost ? -0.7 : dy / d, dt);
    follow($this, 5, won ? p.nd_1 < 0.16 ? 1.0 : 0.0 : near < 3.4 && p.hd_1.equals(Phase_PLAY_getInstance_0()) && !lost ? coerceIn_0((3.4 - near) / 2.0, 0.35, 1.0) : 0.0, dt, 14.0);
    var tmp;
    if (won) {
      // Inline function 'kotlin.math.sin' call
      var x_0 = p.nd_1 * 17.0;
      var tmp_0 = 0.16 * Math.sin(x_0);
      // Inline function 'kotlin.math.exp' call
      var x_1 = -p.nd_1 * 5.0;
      tmp = tmp_0 * Math.exp(x_1);
    } else {
      tmp = 0.0;
    }
    var gulp = tmp;
    var tmp_1;
    if (won && p.nd_1 > 0.5) {
      // Inline function 'kotlin.math.sin' call
      var x_2 = (p.nd_1 - 0.5) * 7.0;
      // Inline function 'kotlin.math.abs' call
      var x_3 = Math.sin(x_2);
      var tmp_2 = 0.1 * Math.abs(x_3);
      // Inline function 'kotlin.math.exp' call
      var x_4 = -(p.nd_1 - 0.5) * 1.1;
      tmp_1 = tmp_2 * Math.exp(x_4);
    } else {
      tmp_1 = 0.0;
    }
    var hop = tmp_1;
    // Inline function 'kotlin.math.sin' call
    var x_5 = $this.eb_1 * 2.6;
    var sq = gulp + 0.012 * Math.sin(x_5);
    var yy = y + hop;
    var clay = get_POTS()[coerceIn($this.sa_1, 0, get_POTS().length - 1 | 0)];
    if (p.id_1) {
      b($this, 'shelf').wm(x, y - 1.1, 0.0, 0.0, 1.0);
    }
    b($this, 'pot').wm(x, yy, 0.0, 0.0, 1.0, 0.0, 0.0, sq, red(clay), green(clay), blue(clay));
    var lid = blink($this, 1.9);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var k = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var ex = x + k * 0.2;
      var ey = yy - 0.56 * (1 + sq);
      b($this, 'eye').wm(ex, ey, 0.575, 0.0, 1.55, VOID, VOID, sq);
      b($this, 'pupil').wm(ex + $this.vc_1[3] * 0.06, ey + $this.vc_1[4] * 0.07, 0.635, 0.0, 1.55, VOID, VOID, sq);
      if (lid > 0.05) {
        b($this, 'lid').wm(ex, ey + 0.17 * (1 - lid), 0.59, 0.0, 1.58, VOID, VOID, sq, red(clay) * 0.94, green(clay) * 0.94, blue(clay) * 0.94, VOID, VOID, VOID, -0.25);
      }
    }
    if ($this.vc_1[5] > 0.2) {
      b($this, 'mouth').wm(x, yy - 0.83 * (1 + sq), 0.545, 0.0, 0.6 + 0.75 * $this.vc_1[5], VOID, VOID, sq);
    } else {
      b($this, 'smile').wm(x, yy - (lost ? 0.86 : 0.84) * (1 + sq), 0.555, 0.0, 1.3, 0.0, lost ? 3.1416 : 0.0, sq);
    }
    if (won) {
      var t = p.nd_1 - 0.28;
      if (t > 0) {
        $this.xo(x, yy - 0.1, 0.0, 1.0, t, p.dd_1 + p.cd_1.da_1 | 0, p.ed_1.tf());
      }
    }
  }
  function thing($this, p, i, t) {
    var w = p.ed_1;
    var x = t.po_1;
    var y = t.qo_1;
    var u = p.wd_1[i];
    var tmp0 = t.so_1;
    // Inline function 'kotlin.math.atan2' call
    var x_0 = t.ro_1;
    var a = Math.atan2(tmp0, x_0);
    var size = t.to_1;
    switch (t.oo_1.p1_1) {
      case 0:
        b($this, 'knob').wm(x, y, 0.0, 0.0, 1.0);
        if (t.uo_1 > 0) {
          worm($this, p, i, t);
        }

        break;
      case 1:
        var on = w.yo(i);
        var used = !w.zo(i) && !on;
        b($this, 'reel').wm(x, y, 0.0, 0.0, 1.0 + 0.25 * u, 0.0, $this.eb_1 * (on || used ? 0.0 : 0.8), VOID, VOID, VOID, VOID, used ? -0.18 : 0.15 * u);
        if (w.zo(i)) {
          // Inline function 'kotlin.math.sin' call
          var x_1 = $this.eb_1 * 3.0;
          var pulse = 1 + 0.012 * Math.sin(x_1);
          var tmp = _get_parts__cy9fyn($this);
          var tmp_0 = -0.2;
          var tmp_1 = size * pulse;
          var tmp_2 = $this.eb_1 * 0.25;
          var tmp_3 = 8;
          // Inline function 'kotlin.math.round' call
          var x_2 = size * 9.0;
          var tmp$ret$2 = round(x_2);
          tmp.wm(x, y, tmp_0, tmp_1, 0.78, 0.95, 1.0, 0.85, tmp_2, tmp_3, 0.0, tmp$ret$2);
        }

        break;
      case 2:
        var dx = t.uo_1;
        var dy = t.vo_1;
        // Inline function 'kotlin.math.hypot' call

        var half = hypot(dx, dy) / 2;
        var tmp_4 = b($this, 'rail');
        var tmp_5 = x + dx / 2;
        var tmp_6 = y + dy / 2;
        var tmp_7 = -0.12;
        // Inline function 'kotlin.math.atan2' call

        var tmp$ret$4 = Math.atan2(dy, dx);
        tmp_4.wm(tmp_5, tmp_6, tmp_7, 0.0, 1.0, 0.0, tmp$ret$4, VOID, VOID, VOID, VOID, VOID, half);
        var bx = w.ap(i);
        var by = w.bp(i);
        var tmp_8 = b($this, 'bug');
        // Inline function 'kotlin.math.sin' call

        var x_3 = $this.eb_1 * 1.3;
        var tmp_9 = 0.25 * Math.sin(x_3);
        var tmp_10 = 1.0 + 0.1 * u;
        // Inline function 'kotlin.math.sin' call

        var x_4 = $this.eb_1 * 14.0;
        var tmp$ret$6 = Math.sin(x_4);
        tmp_8.wm(bx, by, 0.02, tmp_9, tmp_10, 0.0, 0.1 * tmp$ret$6 * u);
        ready($this, bx, by, w.yo(i));
        break;
      case 3:
        if (w.zo(i)) {
          var tmp_11 = b($this, 'fluff');
          // Inline function 'kotlin.math.sin' call
          var x_5 = $this.eb_1 * 1.6 + x;
          var tmp_12 = y + 0.06 * Math.sin(x_5);
          var tmp_13 = $this.eb_1 * 0.3 + x;
          // Inline function 'kotlin.math.sin' call
          var x_6 = $this.eb_1 * 0.8;
          var tmp_14 = 0.12 * Math.sin(x_6);
          // Inline function 'kotlin.math.sin' call
          var x_7 = $this.eb_1;
          var tmp$ret$9 = Math.sin(x_7);
          tmp_11.wm(x, tmp_12, 0.0, tmp_13, 1.02, tmp_14, 0.1 * tmp$ret$9);
          _get_parts__cy9fyn($this).wm(x, y, -0.35, 0.95, 1.0, 1.0, 0.92, 0.4, 0.0, 5.0);
        }

        break;
      case 4:
        var tmp_15 = -0.34 * u;
        // Inline function 'kotlin.math.cos' call

        var x_8 = u * 9.0;
        var q = tmp_15 * Math.cos(x_8);
        var cx = x;
        b($this, 'shroom').wm(cx, y, 0.0, 0.0, 1.0, 0.0, a - 1.5707964, VOID, VOID, VOID, VOID, VOID, VOID, VOID, q);
        break;
      case 5:
        spikes($this, x, y, a, size);
        break;
      case 6:
        var o = w.cp(i);
        var tmp0_0 = w.qf_1[o + 1 | 0];
        // Inline function 'kotlin.math.atan2' call

        var x_9 = w.qf_1[o];
        var tmp$ret$11 = Math.atan2(tmp0_0, x_9);
        spikes($this, x, y, tmp$ret$11, size);
        b($this, 'hub').wm(x, y, 0.06, 0.0, 1.0);
        break;
      case 7:
        var tmp_16 = 0.35 * u;
        // Inline function 'kotlin.math.sin' call

        var x_10 = u * 10.0;
        var q_0 = tmp_16 * Math.sin(x_10);
        var tmp1_$this = b($this, 'bell');
        var tmp2_scale = 1.0 + 0.08 * u;
        // Inline function 'kotlin.math.sin' call

        var x_11 = $this.eb_1 * 1.9 + y;
        var tmp3_roll = a + 0.035 * Math.sin(x_11);
        var tmp4_glow = 0.2 * u;
        var tmp5_p2 = -q_0;
        tmp1_$this.wm(x, y, 0.0, 0.0, tmp2_scale, 0.0, tmp3_roll, VOID, VOID, VOID, VOID, tmp4_glow, 0.0, VOID, tmp5_p2);
        ready($this, x + t.ro_1 * 0.1, y + t.so_1 * 0.1, w.dp(imul(2, i) + 1 | 0));
        break;
      case 8:
        var c = (l2($this, p, i) % 2 | 0) === 0 ? 16751165 : 10251263;
        b($this, 'burrow').wm(x, y, 0.0, 0.0, 1.0 + 0.18 * u, 0.0, a - 1.5707964, VOID, red(c), green(c), blue(c));
        var tmp_17 = _get_parts__cy9fyn($this);
        var tmp_18 = red(c);
        var tmp_19 = green(c);
        var tmp_20 = blue(c);
        // Inline function 'kotlin.math.sin' call

        var x_12 = $this.eb_1 * 3.0;
        var tmp$ret$14 = Math.sin(x_12);
        tmp_17.wm(x, y, 0.02, 0.38, tmp_18, tmp_19, tmp_20, 0.22 + 0.12 * tmp$ret$14, 0.0, 5.0);
        break;
      case 9:
        var solid = w.ep(t);
        if (t.uo_1 === 0.0) {
          b($this, 'plank').wm(x, y, 0.0, 0.0, 1.0, 0.0, a, VOID, VOID, VOID, VOID, VOID, size);
        } else {
          var c_0 = t.uo_1 === 1.0 ? 16765527 : 9414911;
          if (solid) {
            b($this, 'plank').wm(x, y, 0.0, 0.0, 1.0, 0.0, a, 0.0, red(c_0), green(c_0), blue(c_0), 0.25, size);
          } else {
            var inductionVariable = -2;
            if (inductionVariable <= 2)
              do {
                var k = inductionVariable;
                inductionVariable = inductionVariable + 1 | 0;
                _get_parts__cy9fyn($this).wm(x + t.ro_1 * size * k / 2.4, y + t.so_1 * size * k / 2.4, 0.0, 0.16, red(c_0), green(c_0), blue(c_0), 0.55, 0.0, 5.0);
              }
               while (inductionVariable <= 2);
          }
        }

        break;
      case 10:
        var q_1 = $this.fb_1;
        var c_1 = 1 - q_1;
        b($this, 'lamp').wm(x, y, 0.0, 0.0, 1.0 + 0.12 * u, 0.0, 0.0, 0.0, 0.42 * c_1 + 0.2 * q_1, 0.74 * c_1 + 0.24 * q_1, 1.0 * c_1 + 0.56 * q_1);
        if (q_1 < 0.5) {
          b($this, 'sunny').wm(x, y, 0.07, 0.0, 1.0 - q_1, 0.0, $this.eb_1 * 0.4);
        } else {
          var tmp_21 = b($this, 'moony');
          // Inline function 'kotlin.math.sin' call
          var x_13 = $this.eb_1;
          var tmp$ret$15 = Math.sin(x_13);
          tmp_21.wm(x, y, 0.07, 0.0, q_1, 0.0, 0.12 * tmp$ret$15);
        }

        ready($this, x, y, w.dp(imul(2, i) + 1 | 0));
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  }
  function l2($this, p, i) {
    var n = 0;
    var inductionVariable = 0;
    if (inductionVariable < i)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (p.cd_1.ha_1.o(k).oo_1.equals(Kind_HOLE_getInstance())) {
          n = n + 1 | 0;
        }
      }
       while (inductionVariable < i);
    return n / 2 | 0;
  }
  function ready($this, x, y, on) {
    if (!on)
      return Unit_instance;
    var t = $this.eb_1 * 0.7 % 1.0;
    _get_parts__cy9fyn($this).wm(x, y, -0.3, 0.55 + 0.35 * t, 1.0, 1.0, 1.0, 0.38 * (1 - t), 0.0, 4.0);
  }
  function spikes($this, x, y, a, size) {
    // Inline function 'kotlin.math.cos' call
    var c = Math.cos(a);
    // Inline function 'kotlin.math.sin' call
    var s = Math.sin(a);
    b($this, 'bramble').wm(x, y, 0.0, 0.0, 1.0, 0.0, a, VOID, VOID, VOID, VOID, VOID, size - 0.02);
    // Inline function 'kotlin.math.max' call
    var b_0 = numberToInt(size * 2 / 0.34);
    var n = Math.max(2, b_0);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var d = -size + size * 2 * (k + 0.5) / n;
        b($this, 'thorn').wm(x + c * d, y + s * d, 0.0, 0.0, (k % 2 | 0) === 0 ? 1.0 : 0.84, 0.0, a + ((k % 2 | 0) === 0 ? 0.16 : -0.2));
      }
       while (inductionVariable < n);
  }
  function worm($this, p, i, t) {
    var tmp0 = p.gd_1;
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.ze_1 === i && element.jf_1 < 0) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var r = tmp;
    var left = coerceIn_0(1 - p.ed_1.qf_1[p.ed_1.cp(i) + 1 | 0] / t.uo_1, 0.0, 1.0);
    var at = 1.6 + 3.2 * (1 - left);
    var k = coerceAtMost(numberToInt(at), r.bf_1 - 2 | 0);
    var f = at - k;
    var x = r.cf_1[k] + (r.cf_1[k + 1 | 0] - r.cf_1[k]) * f;
    var y = r.df_1[k] + (r.df_1[k + 1 | 0] - r.df_1[k]) * f;
    var tmp0_0 = r.df_1[k + 1 | 0] - r.df_1[k];
    // Inline function 'kotlin.math.atan2' call
    var x_0 = r.cf_1[k + 1 | 0] - r.cf_1[k];
    var a = Math.atan2(tmp0_0, x_0) + 1.5707964;
    var hurry = 5.0 + 12.0 * (1 - left);
    var tmp_0 = b($this, 'worm');
    var tmp_1 = a + 3.1416;
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.eb_1 * hurry;
    var tmp_2 = 0.05 * Math.sin(x_1);
    var tmp_3;
    if (left < 0.3) {
      // Inline function 'kotlin.math.sin' call
      var x_2 = $this.eb_1 * 16.0;
      tmp_3 = 0.15 + 0.15 * Math.sin(x_2);
    } else {
      tmp_3 = 0.0;
    }
    tmp_0.wm(x, y, 0.12, 0.0, 0.95, 0.0, tmp_1, tmp_2, VOID, VOID, VOID, tmp_3);
    _get_parts__cy9fyn($this).wm(x, y, 0.5, 0.001, 1.0, 1.0, 1.0, 0.0);
  }
  function cord($this, r) {
    var n = r.bf_1;
    var along = 0.0;
    var px = new Float32Array(n);
    var py = new Float32Array(n);
    var tmp;
    if (r.kf_1 > 0.03) {
      var tmp_0 = 0.16 * r.kf_1;
      // Inline function 'kotlin.math.sin' call
      var x = $this.eb_1 * 46.0;
      tmp = tmp_0 * Math.sin(x);
    } else {
      tmp = 0.0;
    }
    var shake = tmp;
    var nx = -(r.df_1[n - 1 | 0] - r.df_1[0]);
    var ny = r.cf_1[n - 1 | 0] - r.cf_1[0];
    // Inline function 'kotlin.math.hypot' call
    var m = hypot(nx, ny) + 0.01;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.sin' call
        var x_0 = 3.1416 * i / (n - 1 | 0);
        var s = shake * Math.sin(x_0);
        px[i] = r.cf_1[i] + nx / m * s;
        py[i] = r.df_1[i] + ny / m * s;
      }
       while (inductionVariable < n);
    var b = _get_cords__iw5qn8($this);
    var inductionVariable_0 = 0;
    var last = n - 1 | 0;
    if (inductionVariable_0 < last)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp0 = px[i_0 + 1 | 0] - px[i_0];
        // Inline function 'kotlin.math.hypot' call
        var y = py[i_0 + 1 | 0] - py[i_0];
        var piece = hypot(tmp0, y);
        if (!(i_0 === r.jf_1)) {
          var a = i_0 > 0 && !((i_0 - 1 | 0) === r.jf_1) ? i_0 - 1 | 0 : -1;
          var d = (i_0 + 2 | 0) < n && !((i_0 + 1 | 0) === r.jf_1) ? i_0 + 2 | 0 : -1;
          var tmp_1 = a >= 0 ? px[a] : 2 * px[i_0] - px[i_0 + 1 | 0];
          var tmp_2 = a >= 0 ? py[a] : 2 * py[i_0] - py[i_0 + 1 | 0];
          var tmp_3 = px[i_0];
          var tmp_4 = along;
          var tmp_5 = px[i_0 + 1 | 0];
          var tmp_6 = py[i_0 + 1 | 0];
          var tmp_7 = d >= 0 ? px[d] : 2 * px[i_0 + 1 | 0] - px[i_0];
          var tmp_8 = d >= 0 ? py[d] : 2 * py[i_0 + 1 | 0] - py[i_0];
          // Inline function 'kotlin.math.max' call
          var b_0 = r.if_1;
          var tmp$ret$4 = Math.max(0.0, b_0);
          b.ln(tmp_1, tmp_2, 0.0, 0.066, tmp_3, 0.0, 0.0, tmp_4, tmp_5, tmp_6, 0.0, piece, tmp_7, tmp_8, 0.0, tmp$ret$4);
          var o = imul(b.um_1 - 1 | 0, 16);
          b.tm_1[o + 5 | 0] = py[i_0];
          b.tm_1[o + 6 | 0] = 0.0;
        }
        along = along + piece;
      }
       while (inductionVariable_0 < last);
  }
  function hand_0($this, p, code) {
    var i = code >> 1;
    var t = p.ed_1.of_1.o(i);
    var x;
    var y;
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.eb_1 * 5.5;
    var beat = 0.5 + 0.5 * Math.sin(x_0);
    if ((code & 1) === 0) {
      var tmp0 = p.gd_1;
      var tmp$ret$1;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.ze_1 === i && element.jf_1 < 0) {
            tmp$ret$1 = element;
            break $l$block;
          }
        }
        tmp$ret$1 = null;
      }
      var tmp0_elvis_lhs = tmp$ret$1;
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return Unit_instance;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var r = tmp;
      var k = r.bf_1 / 2 | 0;
      // Inline function 'kotlin.math.sin' call
      var x_1 = $this.eb_1 * 3.4;
      var s = Math.sin(x_1);
      var dx = r.cf_1[k + 1 | 0] - r.cf_1[k];
      var dy = r.df_1[k + 1 | 0] - r.df_1[k];
      // Inline function 'kotlin.math.hypot' call
      var d = hypot(dx, dy) + 0.001;
      x = r.cf_1[k] - dy / d * s * 0.8;
      y = r.df_1[k] + dx / d * s * 0.8;
      var inductionVariable = 0;
      if (inductionVariable <= 5)
        do {
          var q = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          _get_parts__cy9fyn($this).wm(r.cf_1[k] - dy / d * (-0.8 + 0.32 * q), r.df_1[k] + dx / d * (-0.8 + 0.32 * q), 0.8, 0.07, 1.0, 1.0, 1.0, 0.9, 0.0, 5.0);
        }
         while (inductionVariable <= 5);
    } else {
      x = t.oo_1.equals(Kind_PUFF_getInstance()) ? p.jd_1 : p.ed_1.ap(i);
      y = t.oo_1.equals(Kind_PUFF_getInstance()) ? p.kd_1 : p.ed_1.bp(i);
      _get_parts__cy9fyn($this).wm(x, y, 0.8, 0.5 + 0.35 * beat, 1.0, 0.95, 0.5, 0.9 * (1 - beat), 0.0, 4.0);
    }
    Glyphs_instance.mn(_get_signs__bexdc5($this), 17, x + 0.28, y - 0.42, 1.0, 0.62 - ((code & 1) === 1 ? 0.06 * beat : 0.0));
  }
  function part($this, x) {
    // Inline function 'kotlin.math.floor' call
    return x - Math.floor(x);
  }
  function air($this) {
    var n = $this.ua_1 === 5 || $this.fb_1 > 0.5 ? 16 : 9;
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = part($this, i * 0.618034);
        var c = part($this, i * 0.754878);
        var e = part($this, i * 0.56984);
        if ($this.ua_1 === 5 || $this.fb_1 > 0.5) {
          var tmp = -6.0;
          // Inline function 'kotlin.math.sin' call
          var x = $this.eb_1 * 0.3 + i;
          var tmp$ret$0 = Math.sin(x);
          var x_0 = tmp + 12.0 * part($this, a + 0.02 * tmp$ret$0);
          var y = 14.0 * part($this, c + $this.eb_1 * 0.012 * (0.5 + e));
          // Inline function 'kotlin.math.sin' call
          var x_1 = $this.eb_1 * (0.8 + e) + i * 2.0;
          // Inline function 'kotlin.math.max' call
          var b = Math.sin(x_1);
          var g = Math.max(0.0, b);
          var tmp_0 = _get_parts__cy9fyn($this);
          // Inline function 'kotlin.math.sin' call
          var x_2 = $this.eb_1 * 0.7 + i;
          var tmp$ret$3 = Math.sin(x_2);
          tmp_0.wm(x_0 + 0.4 * tmp$ret$3, y, -0.6 + 1.2 * e, 0.13 + 0.1 * g, 0.85, 1.0, 0.5, 0.75 * g, 0.0, 5.0);
        } else if ($this.ua_1 === 3) {
          var t = part($this, c + $this.eb_1 * 0.02 * (0.5 + e));
          var tmp_1 = _get_parts__cy9fyn($this);
          var tmp_2 = -6.0 + 12.0 * a;
          // Inline function 'kotlin.math.sin' call
          var x_3 = $this.eb_1 * 0.5 + i;
          var tmp_3 = tmp_2 + 0.5 * Math.sin(x_3);
          var tmp_4 = 14.0 * t;
          var tmp_5 = -0.5 + e;
          var tmp_6 = 0.05 + 0.04 * e;
          // Inline function 'kotlin.math.min' call
          var b_0 = 6 * t;
          var tmp_7 = 0.5 * Math.min(1.0, b_0);
          // Inline function 'kotlin.math.min' call
          var b_1 = 6 * (1 - t);
          var tmp$ret$6 = Math.min(1.0, b_1);
          tmp_1.wm(tmp_3, tmp_4, tmp_5, tmp_6, 1.0, 0.9, 0.7, tmp_7 * tmp$ret$6, 0.0, 5.0);
        } else {
          var t_0 = part($this, c + $this.eb_1 * (0.035 + 0.02 * e));
          var q = $this.ua_1 === 4 ? Companion_getInstance_15().mp_1[i % 4 | 0] : $this.ua_1 === 1 ? 16777215 : get_BLOOMS()[i % get_BLOOMS().length | 0];
          var tmp_8 = _get_parts__cy9fyn($this);
          var tmp_9 = -7.0 + 14.0 * part($this, a + $this.eb_1 * 0.012);
          // Inline function 'kotlin.math.sin' call
          var x_4 = $this.eb_1 * 0.9 + i * 2.0;
          var tmp_10 = tmp_9 + 0.8 * Math.sin(x_4);
          var tmp_11 = 15.0 * (1 - t_0);
          var tmp_12 = -0.7 + 1.5 * e;
          var tmp_13 = ($this.ua_1 === 1 ? 0.06 : 0.13) + 0.05 * a;
          var tmp_14 = red(q);
          var tmp_15 = green(q);
          var tmp_16 = blue(q);
          // Inline function 'kotlin.math.min' call
          var b_2 = 8 * t_0;
          var tmp_17 = 0.85 * Math.min(1.0, b_2);
          // Inline function 'kotlin.math.min' call
          var b_3 = 6 * (1 - t_0);
          var tmp$ret$9 = Math.min(1.0, b_3);
          tmp_8.wm(tmp_10, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_17 * tmp$ret$9, $this.eb_1 * (0.6 + c) + i, $this.ua_1 === 1 ? 5.0 : 7.0, 0.0, $this.eb_1 * (1.4 + a) + i);
        }
      }
       while (inductionVariable < n);
  }
  function send($this) {
    var n = 0;
    var _iterator__ex2g4s = _get_all__e6589c($this).f();
    while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      n = n + imul(b.um_1, 16) | 0;
    }
    if (n > $this.zb_1.length)
      $this.zb_1 = new Float32Array(imul(n, 3) / 2 | 0);
    n = 0;
    var _iterator__ex2g4s_0 = _get_all__e6589c($this).f();
    while (_iterator__ex2g4s_0.g()) {
      var b_0 = _iterator__ex2g4s_0.h();
      b_0.vm_1 = imul(n, 4);
      var tmp0 = b_0.tm_1;
      var tmp2 = $this.zb_1;
      var tmp4 = n;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = imul(b_0.um_1, 16);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, tmp2, tmp4, 0, endIndex);
      n = n + imul(b_0.um_1, 16) | 0;
    }
    $this.oa_1.np($this.zb_1, n);
  }
  function draw($this, p) {
    var r = 10.5;
    M4_instance.bo($this.dc_1, $this.hc_1[0] * 20, 7.0 + $this.hc_1[1] * 20, $this.hc_1[2] * 20, 0.0, 7.0, 0.0, 0.0, 1.0, 0.0);
    M4_instance.do($this.ec_1, -r * 0.75, r * 0.75, -r, r, 6.0, 34.0);
    M4_instance.ao($this.fc_1, $this.ec_1, $this.dc_1);
    var cord = _get_cords__iw5qn8($this);
    $this.oa_1.op();
    $this.oa_1.pp(true, true, Blend_NONE_getInstance(), Cull_NONE_getInstance());
    _get_bodyShadow__pqk0vd($this).rn();
    $this.oa_1.qp(_get_bodyShadow__pqk0vd($this).ej('uSunVP'), $this.fc_1);
    var _iterator__ex2g4s = $this.mb_1.z2().f();
    while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      if (!(b === cord) && b.um_1 > 0) {
        $this.oa_1.rp(ensureNotNull(b.sm_1).yn_1, b.sm_1.xn_1, b.vm_1, b.um_1);
      }
    }
    if (cord.um_1 > 0) {
      _get_ropeShadow__zbv4yv($this).rn();
      $this.oa_1.qp(_get_ropeShadow__zbv4yv($this).ej('uSunVP'), $this.fc_1);
      $this.oa_1.rp(ensureNotNull(cord.rm_1).yn_1, cord.rm_1.xn_1, cord.vm_1, cord.um_1);
    }
    hang($this);
    var sh = $this.wa_1.am_1;
    var tmp = $this.ic_1;
    // Inline function 'kotlin.math.sin' call
    var x = $this.eb_1 * 71.0;
    var tmp_0 = tmp + sh * Math.sin(x);
    var tmp_1 = $this.jc_1;
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.eb_1 * 83.0;
    var tmp_2 = tmp_1 + sh * Math.sin(x_0);
    var tmp_3 = $this.kc_1;
    var tmp_4 = $this.kc_1 * 0.012;
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.eb_1 * 0.23;
    var tmp_5 = tmp_4 * Math.sin(x_1);
    var tmp_6 = $this.kc_1 * 0.006;
    // Inline function 'kotlin.math.sin' call
    var x_2 = $this.eb_1 * 0.31;
    var tmp$ret$3 = Math.sin(x_2);
    place($this, tmp_0, tmp_2, tmp_3, tmp_5, tmp_6 * tmp$ret$3);
    if (!($this.yc_1 == null)) {
      $this.oa_1.sp($this.cb_1, $this.db_1, red($this.zc_1), green($this.zc_1), blue($this.zc_1));
    } else {
      $this.oa_1.sp($this.cb_1, $this.db_1, 0.62, 0.76, 0.56);
    }
    $this.oa_1.tp();
    var has = $this.oa_1.up();
    var tmp_7 = $this;
    var tmp_8;
    if (has) {
      // Inline function 'kotlin.math.min' call
      var b_0 = $this.gb_1 + 0.06;
      tmp_8 = Math.min(1.0, b_0);
    } else {
      tmp_8 = 0.0;
    }
    tmp_7.gb_1 = tmp_8;
    var k = 1 - 0.62 * $this.za_1;
    if ($this.yc_1 == null) {
      _get_back__d46edg($this).rn();
      $this.oa_1.pp(false, false, Blend_NONE_getInstance(), Cull_NONE_getInstance());
      $this.oa_1.qp(_get_back__d46edg($this).ej('uVP'), $this.cc_1);
      $this.oa_1.qp(_get_back__d46edg($this).ej('uSunVP'), $this.fc_1);
      $this.oa_1.vp(_get_back__d46edg($this).ej('uRect'), $this.wc_1[0], $this.wc_1[1], $this.wc_1[2], $this.wc_1[3]);
      $this.oa_1.wp(_get_back__d46edg($this).ej('uZ'), -1.15);
      $this.oa_1.xp(_get_back__d46edg($this).ej('uShadow'), 0);
      $this.oa_1.xp(_get_back__d46edg($this).ej('uTex'), 2);
      $this.oa_1.vp(_get_back__d46edg($this).ej('uTexel'), 1.0 / $this.lb_1, 1.0 / $this.lb_1, 6.0E-4, 0.0);
      $this.oa_1.yp(_get_back__d46edg($this).ej('uNight'), $this.fb_1, $this.va_1.jo_1, 0.0);
      $this.oa_1.wp(_get_back__d46edg($this).ej('uShow'), $this.gb_1);
      $this.oa_1.wp(_get_back__d46edg($this).ej('uDim'), k);
      $this.oa_1.zp($this.yb_1, 0, 1);
    }
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      $l$loop: do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var g = q === 0 ? _get_body__d4fd9l($this) : _get_rope__dd8b6h($this);
        var b_1 = _get_cords__iw5qn8($this);
        if (q === 1 && b_1.um_1 === 0)
          continue $l$loop;
        g.rn();
        light($this, g, k);
        $this.oa_1.pp(true, true, q === 0 ? Blend_NONE_getInstance() : Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
        if (q === 0) {
          var _iterator__ex2g4s_0 = $this.mb_1.z2().f();
          while (_iterator__ex2g4s_0.g()) {
            var s = _iterator__ex2g4s_0.h();
            if (!(s === b_1) && s.um_1 > 0) {
              $this.oa_1.rp(ensureNotNull(s.rm_1).yn_1, s.rm_1.xn_1, s.vm_1, s.um_1);
            }
          }
        } else {
          var k2 = $this.ta_1;
          var c1 = k2 === 0 ? $this.va_1.ho_1 : get_CORDS()[imul(2, k2)];
          var c2 = k2 === 0 ? $this.va_1.io_1 : get_CORDS()[imul(2, k2) + 1 | 0];
          $this.oa_1.yp(g.ej('uDye'), red(c1), green(c1), blue(c1));
          $this.oa_1.yp(g.ej('uDye2'), red(c2), green(c2), blue(c2));
          $this.oa_1.rp(ensureNotNull(b_1.rm_1).yn_1, b_1.rm_1.xn_1, b_1.vm_1, b_1.um_1);
        }
      }
       while (inductionVariable <= 1);
    if (_get_parts__cy9fyn($this).um_1 > 0) {
      _get_part__dbvu0o($this).rn();
      $this.oa_1.pp(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
      $this.oa_1.qp(_get_part__dbvu0o($this).ej('uVP'), $this.cc_1);
      $this.oa_1.yp(_get_part__dbvu0o($this).ej('uLv'), -0.4, 0.7, 0.6);
      $this.oa_1.zp($this.yb_1, _get_parts__cy9fyn($this).vm_1, _get_parts__cy9fyn($this).um_1);
    }
    if (_get_signs__bexdc5($this).um_1 > 0) {
      _get_glyph__h1hxaz($this).rn();
      $this.oa_1.pp(false, false, Blend_PREMULTIPLIED_getInstance(), Cull_NONE_getInstance());
      $this.oa_1.aq();
      $this.oa_1.qp(_get_glyph__h1hxaz($this).ej('uVP'), $this.cc_1);
      $this.oa_1.xp(_get_glyph__h1hxaz($this).ej('uTex'), 0);
      $this.oa_1.zp($this.yb_1, _get_signs__bexdc5($this).vm_1, _get_signs__bexdc5($this).um_1);
    }
  }
  function light($this, g, k) {
    var n = $this.fb_1;
    $this.oa_1.qp(g.ej('uVP'), $this.cc_1);
    $this.oa_1.qp(g.ej('uSunVP'), $this.fc_1);
    $this.oa_1.yp(g.ej('uEye'), $this.gc_1[0], $this.gc_1[1], $this.gc_1[2]);
    $this.oa_1.yp(g.ej('uL'), $this.hc_1[0], $this.hc_1[1], $this.hc_1[2]);
    light$c($this, g, n, k, 'uSunC', $this.va_1.eo_1, 0.92, 0.34, 0.42, 0.72);
    light$c($this, g, n, k, 'uSky', $this.va_1.fo_1, 0.74, 0.22, 0.28, 0.58);
    light$c($this, g, n, k, 'uEarth', $this.va_1.go_1, 0.62, 0.14, 0.17, 0.36);
    $this.oa_1.xp(g.ej('uShadow'), 0);
    $this.oa_1.vp(g.ej('uTexel'), 1.0 / $this.lb_1, 1.0 / $this.lb_1, 0.0012, 0.0);
    $this.oa_1.wp(g.ej('uAlpha'), 1.0);
  }
  function Companion_15() {
    Companion_instance_15 = this;
    this.fp_1 = 0.5231;
    this.gp_1 = 1.2533;
    this.hp_1 = 24.0;
    this.ip_1 = 0.017453292;
    this.jp_1 = 1.5707964;
    this.kp_1 = -1.15;
    this.lp_1 = 0.045;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.mp_1 = new Int32Array([15895086, 15029037, 16170555, 13201454]);
  }
  var Companion_instance_15;
  function Companion_getInstance_15() {
    if (Companion_instance_15 == null)
      new Companion_15();
    return Companion_instance_15;
  }
  function light$c(this$0, $g, n, $k, u, v, s, nr, ng, nb) {
    var r = red(v);
    var gr = green(v);
    var b = blue(v);
    this$0.oa_1.yp($g.ej(u), (r * r * s * (1 - n) + nr * n) * $k, (gr * gr * s * (1 - n) + ng * n) * $k, (b * b * s * (1 - n) + nb * n) * $k);
  }
  function Scene(gpu, mesh, tick) {
    Companion_getInstance_15();
    this.oa_1 = gpu;
    this.pa_1 = mesh;
    this.qa_1 = tick;
    this.ra_1 = null;
    this.sa_1 = 0;
    this.ta_1 = 0;
    this.ua_1 = 0;
    this.va_1 = get_LOOKS().o(0);
    this.wa_1 = new Fx();
    this.xa_1 = false;
    this.ya_1 = 0.0;
    this.za_1 = 0.0;
    this.ab_1 = new Float32Array(42);
    this.bb_1 = 0;
    this.cb_1 = 1;
    this.db_1 = 1;
    this.eb_1 = 0.0;
    this.fb_1 = 0.0;
    this.gb_1 = 0.0;
    this.hb_1 = 0.0;
    this.ib_1 = 0.0;
    this.jb_1 = 1.0;
    this.kb_1 = 1.0;
    this.lb_1 = 2048;
    this.mb_1 = HashMap_init_$Create$();
    this.yb_1 = 0;
    this.zb_1 = new Float32Array(8192);
    this.ac_1 = new Float32Array(16);
    this.bc_1 = new Float32Array(16);
    this.cc_1 = new Float32Array(16);
    this.dc_1 = new Float32Array(16);
    this.ec_1 = new Float32Array(16);
    this.fc_1 = new Float32Array(16);
    this.gc_1 = new Float32Array(3);
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.also' call
    var this_0 = new Float32Array([-0.46, 0.8, 0.92]);
    // Inline function 'kotlin.math.sqrt' call
    var x = this_0[0] * this_0[0] + this_0[1] * this_0[1] + this_0[2] * this_0[2];
    var l = Math.sqrt(x);
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this_0[i] = this_0[i] / l;
      }
       while (inductionVariable <= 2);
    tmp.hc_1 = this_0;
    this.ic_1 = 0.0;
    this.jc_1 = 7.0;
    this.kc_1 = 40.0;
    this.lc_1 = 0.0;
    this.mc_1 = 7.0;
    this.nc_1 = 40.0;
    this.oc_1 = true;
    var tmp_0 = this;
    // Inline function 'kotlin.floatArrayOf' call
    tmp_0.pc_1 = new Float32Array([-4.62, -0.25, 4.62, 14.1]);
    this.qc_1 = new Float32Array(4);
    this.rc_1 = 1 / 60.0;
    this.sc_1 = new Float32Array(300);
    this.tc_1 = 0;
    this.uc_1 = null;
    this.vc_1 = new Float32Array(6);
    this.wc_1 = new Float32Array(4);
    this.xc_1 = true;
    this.yc_1 = null;
    this.zc_1 = 0;
  }
  protoOf(Scene).bd = function (p, world, cut) {
    this.ra_1 = p;
    // Inline function 'kotlin.mod' call
    var other = get_LOOKS().i();
    var r = world % other | 0;
    var n = r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0;
    if (!(n === this.ua_1) || cut) {
      this.ua_1 = n;
      this.va_1 = get_LOOKS().o(n);
      if (!(this.nb_1 == null)) {
        paint(this, true);
      } else
        this.gb_1 = 0.0;
    }
    this.wa_1.h3();
    this.fb_1 = p.ed_1.bq() ? 1.0 : 0.0;
    fill_0(this.vc_1, 0.0);
    this.bb_1 = 0;
    aim(this);
  };
  protoOf(Scene).ad = function (l, b, r, t) {
    if (this.pc_1[0] === l && this.pc_1[1] === b && this.pc_1[2] === r && this.pc_1[3] === t)
      return Unit_instance;
    this.pc_1[0] = l;
    this.pc_1[1] = b;
    this.pc_1[2] = r;
    this.pc_1[3] = t;
    aim(this);
  };
  protoOf(Scene).kg = function () {
    this.wa_1.h3();
    fill_0(this.vc_1, 0.0);
    this.bb_1 = 0;
  };
  protoOf(Scene).cq = function () {
    this.oc_1 = true;
    aim(this);
  };
  protoOf(Scene).dq = function (l, t, r, b) {
    if (l === this.hb_1 && t === this.ib_1 && r === this.jb_1 && b === this.kb_1)
      return Unit_instance;
    this.hb_1 = l;
    this.ib_1 = t;
    this.jb_1 = r;
    this.kb_1 = b;
    aim(this);
  };
  protoOf(Scene).eq = function () {
    this.rb_1 = new Program(this.oa_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  p.x+=sign(p.x)*step(.0005,abs(p.x))*i3.x; p.x+=i3.y*p.y*p.y; n.y-=i3.y*2.*p.y*n.x; p.y*=1.+i3.z; p.xz*=1.-i3.z*.5;\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c-p.z*s, p.y*s+p.z*c); n=vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c+p.z*s, p.y, p.z*c-p.x*s); n=vec3(n.x*c+n.z*s, n.y, n.z*c-n.x*s);\n  p+=i0.xyz;\n}\n\nout vec3 vN; out vec3 vC; out vec3 vW; out vec4 vM; out vec3 vS;\nvoid main(){ vec3 p=aPos, n=aNor.xyz; turn(p,n); vN=n; vW=p; vec3 c=mix(aCol.rgb, i2.rgb, aCol.a); vC=c*c; vM=vec4(aMat.x, aMat.z, aMat.w+max(i2.w,0.), min(i2.w,0.)); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s, float r){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*r;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nuniform vec3 uEye, uL, uSunC, uSky, uEarth; uniform float uAlpha;\nvec3 light(vec3 base, vec3 N, vec3 W, vec3 S, float ao, float gloss, float glow){\n  vec3 V=normalize(uEye-W); float nl=dot(N,uL), sh=nl>0.?sun(S+vec3(0.,0.,-.0012*(1.-nl)),1.):1.; float d=clamp(nl*.8+.2,0.,1.)*mix(.35,1.,sh);\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.8+.2*ao*ao); vec3 c=base*(amb+uSunC*d*mix(1.,ao,.4));\n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(8.,140.,gloss)); c+=uSunC*sp*gloss*gloss*.6*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=(uSky*.5+base*.6)*f*(.12+.3*gloss)*ao;\n  vec3 R=reflect(-V,N); c+=gloss*gloss*ao*(uSky*.14*smoothstep(-.1,.9,R.y)+uSunC*.35*smoothstep(.16,.08,length(R.xy-vec2(-.38,.62))));\n  return c+base*glow*.9;\n}\nvec3 tone(vec3 c){ return sqrt(c/(1.+max(c-.75,0.)*.55)); }\n\nin vec3 vN; in vec3 vC; in vec3 vW; in vec4 vM; in vec3 vS; out vec4 o;\nvoid main(){ vec3 N=normalize(vN); if(!gl_FrontFacing) N=-N; vec3 c=light(vC,N,vW,vS,vM.x,vM.y,vM.z)*(1.+vM.w); o=vec4(tone(c),uAlpha); }\n');
    this.sb_1 = new Program(this.oa_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvoid turn(inout vec3 p, inout vec3 n){\n  p.x+=sign(p.x)*step(.0005,abs(p.x))*i3.x; p.x+=i3.y*p.y*p.y; n.y-=i3.y*2.*p.y*n.x; p.y*=1.+i3.z; p.xz*=1.-i3.z*.5;\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c-p.z*s, p.y*s+p.z*c); n=vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c+p.z*s, p.y, p.z*c-p.x*s); n=vec3(n.x*c+n.z*s, n.y, n.z*c-n.x*s);\n  p+=i0.xyz;\n}\nvoid main(){ vec3 p=aPos, n=aNor.xyz; turn(p,n); gl_Position=uSunVP*vec4(p,1.); }', '#version 300 es\nprecision mediump float; void main(){}');
    this.tb_1 = new Program(this.oa_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvec3 at(float t){ return .5*((2.*i1.xyz)+(i2.xyz-i0.xyz)*t+(2.*i0.xyz-5.*i1.xyz+4.*i2.xyz-i3.xyz)*t*t+(3.*i1.xyz-i0.xyz-3.*i2.xyz+i3.xyz)*t*t*t); }\nvoid rope(out vec3 p, out vec3 n, out float along){ float t=aPos.z; vec3 a=at(t), d=normalize(at(t+.02)-at(t-.02)+vec3(1e-5)); vec3 u=normalize(cross(d,vec3(0.,0.,1.))), w=cross(u,d); n=u*aPos.x+w*aPos.y; along=i1.w+i2.w*t; float r=i0.w*(1.+.13*abs(sin(atan(aPos.y,aPos.x)*1.5+along*9.))); p=a+n*r; }\n\nout vec3 vN; out vec3 vW; out vec3 vS; out vec3 vU;\nvoid main(){ vec3 p,n; float l; rope(p,n,l); vN=n; vW=p; vU=vec3(atan(aPos.y,aPos.x),l,i3.w); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s, float r){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*r;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nuniform vec3 uEye, uL, uSunC, uSky, uEarth; uniform float uAlpha;\nvec3 light(vec3 base, vec3 N, vec3 W, vec3 S, float ao, float gloss, float glow){\n  vec3 V=normalize(uEye-W); float nl=dot(N,uL), sh=nl>0.?sun(S+vec3(0.,0.,-.0012*(1.-nl)),1.):1.; float d=clamp(nl*.8+.2,0.,1.)*mix(.35,1.,sh);\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.8+.2*ao*ao); vec3 c=base*(amb+uSunC*d*mix(1.,ao,.4));\n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(8.,140.,gloss)); c+=uSunC*sp*gloss*gloss*.6*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=(uSky*.5+base*.6)*f*(.12+.3*gloss)*ao;\n  vec3 R=reflect(-V,N); c+=gloss*gloss*ao*(uSky*.14*smoothstep(-.1,.9,R.y)+uSunC*.35*smoothstep(.16,.08,length(R.xy-vec2(-.38,.62))));\n  return c+base*glow*.9;\n}\nvec3 tone(vec3 c){ return sqrt(c/(1.+max(c-.75,0.)*.55)); }\n\nin vec3 vN; in vec3 vW; in vec3 vS; in vec3 vU; out vec4 o; uniform vec3 uDye, uDye2;\nvoid main(){ float w=vU.x*1.5+vU.y*9., g=abs(sin(w)), k=smoothstep(.0,.55,g); float ply=step(.5,fract(w/6.2832+.25)); vec3 base=mix(uDye,uDye2,ply*.55); base*=mix(.42,1.05,k)*(.93+.07*sin(vU.x*9.+vU.y*60.)); vec3 c=light(base*base,normalize(vN),vW,vS,mix(.6,1.,k),.18,0.); o=vec4(tone(c),vU.z); }\n');
    this.ub_1 = new Program(this.oa_1, '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n\nvec3 at(float t){ return .5*((2.*i1.xyz)+(i2.xyz-i0.xyz)*t+(2.*i0.xyz-5.*i1.xyz+4.*i2.xyz-i3.xyz)*t*t+(3.*i1.xyz-i0.xyz-3.*i2.xyz+i3.xyz)*t*t*t); }\nvoid rope(out vec3 p, out vec3 n, out float along){ float t=aPos.z; vec3 a=at(t), d=normalize(at(t+.02)-at(t-.02)+vec3(1e-5)); vec3 u=normalize(cross(d,vec3(0.,0.,1.))), w=cross(u,d); n=u*aPos.x+w*aPos.y; along=i1.w+i2.w*t; float r=i0.w*(1.+.13*abs(sin(atan(aPos.y,aPos.x)*1.5+along*9.))); p=a+n*r; }\nvoid main(){ vec3 p,n; float l; rope(p,n,l); gl_Position=uSunVP*vec4(p,1.); }', '#version 300 es\nprecision mediump float; void main(){}');
    this.vb_1 = new Program(this.oa_1, '#version 300 es\nlayout(location=0) in vec2 aQ; uniform mat4 uVP; uniform mat4 uSunVP; uniform vec4 uRect; uniform float uZ; out vec2 vT; out vec3 vS; void main(){ vec3 p=vec3(uRect.xy+aQ*uRect.zw,uZ); vT=vec2(aQ.x*.5+.5,.5-aQ.y*.5); vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s, float r){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*r;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec2 vT; in vec3 vS; out vec4 o; uniform sampler2D uTex; uniform vec3 uNight; uniform float uShow, uDim;\nvoid main(){ float s=(sun(vS,1.6)+sun(vS,4.5))*.5; vec3 c=texture(uTex,vT).rgb; c=mix(vec3(.62,.76,.56),c,uShow); c*=c; c*=mix(vec3(.50,.47,.60),vec3(1.),mix(1.,s,uNight.y)); vec3 dark=vec3(dot(c,vec3(.3,.5,.2)))*vec3(.22,.32,.62)+c*vec3(.06,.10,.22); c=mix(c,dark,uNight.x); c*=uDim; o=vec4(sqrt(c),1.); }\n');
    this.wb_1 = new Program(this.oa_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; uniform mat4 uVP; out vec2 vP; out vec4 vC; flat out vec3 vK;\nvoid main(){ float c=cos(i2.x), s=sin(i2.x); vec2 q=aQ; vP=q; if(i2.y==2.) q.y*=cos(i2.w); if(i2.y==7.) q.x*=.3+.7*abs(cos(i2.w)); if(i2.y==9.) q.x*=.2; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*i0.w; vC=i1; vK=vec3(i2.y,i2.z,i2.w); gl_Position=uVP*vec4(i0.xyz+vec3(q,0.),1.); }\n', '#version 300 es\nprecision highp float; in vec2 vP; in vec4 vC; flat in vec3 vK; out vec4 o; uniform vec3 uLv;\nfloat star(vec2 p){ p.x=abs(p.x); const vec2 a=vec2(.809,-.588), b=vec2(-.809,-.588); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=.92; vec2 ba=vec2(.5878*.42,-.92+.42*.8090); float t=clamp(dot(p,ba)/dot(ba,ba),0.,1.); return length(p-ba*t)*sign(p.y*ba.x-p.x*ba.y); }\nvoid main(){ float r=length(vP), k=vK.x; vec3 c=vC.rgb; float a=0.;\n  if(k<.5){ if(r>1.) discard; float w=.035*sin(vP.x*5.+vK.z*5.)*sin(vP.y*4.+vK.z*9.); float z=sqrt(max(1.-r*r,0.)); float l=dot(vec3(vP,z),uLv)*.5+.5; c=mix(c*vec3(.84,.87,.95),c,smoothstep(.2,.8,l)); a=smoothstep(1.,.42,r+w+max(vK.y-.45,0.)*.9); }\n  else if(k<1.5){ float d=star(vP); float w=fwidth(d)*1.2; a=smoothstep(w,-w,d); c+=.35*smoothstep(-.1,-.4,d); }\n  else if(k<2.5){ vec2 q=abs(vP)-vec2(.62,.95); a=step(max(q.x,q.y),0.); c*=.8+.35*abs(cos(vK.z)); }\n  else if(k<3.5){ float g=max(0.,1.-r); a=g*g*1.6+pow(max(0.,1.-abs(vP.x)*9.),2.)*max(0.,1.-abs(vP.y))+pow(max(0.,1.-abs(vP.y)*9.),2.)*max(0.,1.-abs(vP.x)); a=min(a,1.); }\n  else if(k<4.5){ float t=abs(r-.82); a=smoothstep(.17,.05,t); }\n  else if(k<6.5){ float g=max(0.,1.-r); a=k<5.5?min(1.,g*g*2.4):g*g*(3.-2.*g); }\n  else if(k<7.5){ vec2 q=abs(vP); float d=length(q+vec2(.68,0.))-1.21; a=smoothstep(.05,-.05,d); c*=.86+.2*smoothstep(.02,.09,q.x); }\n  else if(k<8.5){ float w=fwidth(r)*1.3, t=abs(r-.965)-.022, g=fract((atan(vP.y,vP.x)/6.2832+.5)*vK.z); a=smoothstep(w,-w,t)*smoothstep(.0,.08,g)*smoothstep(.62,.54,g); a=max(a,.10*smoothstep(.98,.6,r)*step(r,.96)); }\n  else if(k<9.5){ a=smoothstep(1.,.2,abs(vP.x))*smoothstep(1.,.1,abs(vP.y)); }\n  else { float d=length(vec2(vP.x,vP.y*.8+.18))-.62+.42*max(vP.y,0.)*max(vP.y,0.)*0.; a=smoothstep(.05,-.05,d); c+=.5*smoothstep(.25,.1,length(vP-vec2(-.2,.1))); }\n  a*=vC.a; if(a<.004) discard; o=vec4(c,a); }\n');
    this.xb_1 = new Program(this.oa_1, '#version 300 es\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP; out vec2 vT; out vec4 vC; void main(){ vT=mix(i2.xy,i2.zw,vec2(aQ.x*.5+.5,.5-aQ.y*.5)); vC=i3; gl_Position=uVP*vec4(i0.xyz+vec3(i1.x+aQ.x*i1.z,i1.y+aQ.y*i1.w,0.),1.); }', '#version 300 es\nprecision mediump float; in vec2 vT; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vT); o=t*vec4(vC.rgb*vC.a,vC.a); if(o.a<.004) discard; }');
    this.yb_1 = this.oa_1.fq();
    this.mb_1.h3();
    var _iterator__ex2g4s = get_MESHES().f();
    while (_iterator__ex2g4s.g()) {
      var n = _iterator__ex2g4s.h();
      var s = Companion_instance_14.vn(this.oa_1, this.pa_1(n));
      var tmp0 = this.mb_1;
      // Inline function 'kotlin.collections.set' call
      var value = new Batch(s, s);
      tmp0.a3(n, value);
    }
    this.pb_1 = getValue(this.mb_1, 'cord');
    this.nb_1 = new Batch(null);
    this.ob_1 = new Batch(null);
    this.qb_1 = plus(plus(this.mb_1.z2(), _get_parts__cy9fyn(this)), _get_signs__bexdc5(this));
    this.oa_1.gq(this.lb_1);
    paint(this, true);
  };
  protoOf(Scene).hq = function (width, height) {
    this.cb_1 = width;
    this.db_1 = height;
    if (this.jb_1 <= 1.0) {
      this.jb_1 = this.cb_1;
      this.kb_1 = this.db_1;
    }
    this.oc_1 = true;
    aim(this);
  };
  protoOf(Scene).iq = function (x, y) {
    toScreen(this, x, y, 0.0);
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([this.qc_1[0], this.qc_1[1]]);
  };
  protoOf(Scene).sg = function (px, py) {
    place(this, this.ic_1, this.jc_1, this.kc_1);
    // Inline function 'kotlin.math.tan' call
    var x = 24.0 * 0.017453292 / 2;
    var t = Math.tan(x);
    var a = (px / this.cb_1 * 2 - 1) * t * this.cb_1 / this.db_1;
    var b = (1 - py / this.db_1 * 2) * t;
    var dx = this.ac_1[0] * a + this.ac_1[1] * b - this.ac_1[2];
    var dy = this.ac_1[4] * a + this.ac_1[5] * b - this.ac_1[6];
    var dz = this.ac_1[8] * a + this.ac_1[9] * b - this.ac_1[10];
    var k = -this.gc_1[2] / dz;
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([this.gc_1[0] + dx * k, this.gc_1[1] + dy * k]);
  };
  protoOf(Scene).tg = function (x, y) {
    if (this.bb_1 === 14) {
      var tmp0 = this.ab_1;
      // Inline function 'kotlin.collections.copyInto' call
      var destination = this.ab_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, destination, 0, 3, 42);
      this.bb_1 = this.bb_1 - 1 | 0;
    }
    this.ab_1[imul(3, this.bb_1)] = x;
    this.ab_1[imul(3, this.bb_1) + 1 | 0] = y;
    this.ab_1[imul(3, this.bb_1) + 2 | 0] = this.eb_1;
    this.bb_1 = this.bb_1 + 1 | 0;
  };
  protoOf(Scene).jq = function (raw) {
    // Inline function 'kotlin.math.min' call
    var r = Math.min(raw, 0.1);
    var tmp = this;
    var tmp_0;
    // Inline function 'kotlin.math.abs' call
    var x = r - this.rc_1;
    if (Math.abs(x) < this.rc_1 * 0.6) {
      tmp_0 = this.rc_1 + (r - this.rc_1) * 0.12;
    } else {
      tmp_0 = r;
    }
    tmp.rc_1 = tmp_0;
    // Inline function 'kotlin.math.min' call
    var a = this.rc_1;
    var dt = Math.min(a, 0.05);
    var _unary__edvuaz = this.tc_1;
    this.tc_1 = _unary__edvuaz + 1 | 0;
    this.sc_1[_unary__edvuaz] = raw * 1000;
    if (this.tc_1 === this.sc_1.length) {
      this.tc_1 = 0;
      var s = sortedArray(this.sc_1);
      var tmp0_safe_receiver = this.uc_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.floatArrayOf' call
        tmp0_safe_receiver(new Float32Array([average(s), s[285], s[297]]));
      }
    }
    this.eb_1 = this.eb_1 + dt;
    var tmp_1 = this;
    var tmp_2 = this.za_1;
    var tmp_3 = this.ya_1 - this.za_1;
    // Inline function 'kotlin.math.min' call
    var b = dt * 9.0;
    tmp_1.za_1 = tmp_2 + tmp_3 * Math.min(1.0, b);
    var p = this.ra_1;
    if (p == null) {
      this.oa_1.sp(this.cb_1, this.db_1, 0.62, 0.76, 0.56);
      this.qa_1(dt);
      return Unit_instance;
    }
    if (!this.xa_1) {
      p.kq(dt);
    }
    var tmp_4 = get_BLOOMS();
    var tmp0 = imul(p.dd_1, 5) + p.cd_1.da_1 | 0;
    // Inline function 'kotlin.mod' call
    var other = get_BLOOMS().length;
    var r_0 = tmp0 % other | 0;
    var tmp$ret$5 = r_0 + (other & ((r_0 ^ other) & (r_0 | (-r_0 | 0))) >> 31) | 0;
    this.wa_1.om(p.fd_1, tmp_4[tmp$ret$5]);
    this.qa_1(dt);
    if (!this.xa_1) {
      this.wa_1.pm(p.hd_1.equals(Phase_WAIT_getInstance()) ? dt * 0.25 : dt);
    }
    var tmp_5 = this;
    var tmp_6 = this.fb_1;
    var tmp_7 = (p.ed_1.bq() ? 1.0 : 0.0) - this.fb_1;
    // Inline function 'kotlin.math.exp' call
    var x_0 = -dt * 6.0;
    tmp_5.fb_1 = tmp_6 + tmp_7 * (1 - Math.exp(x_0));
    // Inline function 'kotlin.math.exp' call
    var x_1 = -dt * 5.0;
    var e = 1 - Math.exp(x_1);
    this.ic_1 = this.ic_1 + (this.lc_1 - this.ic_1) * e;
    this.jc_1 = this.jc_1 + (this.mc_1 - this.jc_1) * e;
    this.kc_1 = this.kc_1 + (this.nc_1 - this.kc_1) * e;
    var _iterator__ex2g4s = _get_all__e6589c(this).f();
    while (_iterator__ex2g4s.g()) {
      var b_0 = _iterator__ex2g4s.h();
      b_0.um_1 = 0;
    }
    if (this.ra_1 === p) {
      fill_2(this, p, dt);
      send(this);
      draw(this, p);
    }
  };
  protoOf(Scene).lq = function (n, x, y, z, yaw, scale, pitch, roll) {
    return b(this, n).wm(x, y, z, yaw, scale, pitch, roll);
  };
  protoOf(Scene).mq = function (n, x, y, z, yaw, scale, pitch, roll, $super) {
    pitch = pitch === VOID ? 0.0 : pitch;
    roll = roll === VOID ? 0.0 : roll;
    var tmp;
    if ($super === VOID) {
      this.lq(n, x, y, z, yaw, scale, pitch, roll);
      tmp = Unit_instance;
    } else {
      tmp = $super.lq.call(this, n, x, y, z, yaw, scale, pitch, roll);
    }
    return tmp;
  };
  protoOf(Scene).nq = function (clay, kind, asleep, drops) {
    var c = get_POTS()[clay];
    var r = red(c);
    var g = green(c);
    var u = blue(c);
    b(this, 'pot').wm(0.0, 0.0, 0.0, 0.0, 1.0, VOID, VOID, VOID, r, g, u);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var k = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var ex = k * 0.2;
      b(this, 'eye').wm(ex, -0.56, 0.575, 0.0, 1.55);
      b(this, 'pupil').wm(ex, -0.53, 0.635, 0.0, 1.55);
      if (asleep) {
        b(this, 'lid').wm(ex, -0.56, 0.59, 0.0, 1.58, VOID, VOID, VOID, r * 0.94, g * 0.94, u * 0.94, VOID, VOID, VOID, -0.25);
      }
    }
    b(this, 'smile').wm(0.0, -0.84, 0.555, 0.0, asleep ? 0.9 : 1.3);
    if (kind >= 0) {
      this.xo(0.0, -0.1, 0.0, 1.0, 9.0, kind, drops);
    }
  };
  protoOf(Scene).oq = function (clay, kind, asleep, drops, $super) {
    drops = drops === VOID ? 3 : drops;
    var tmp;
    if ($super === VOID) {
      this.nq(clay, kind, asleep, drops);
      tmp = Unit_instance;
    } else {
      tmp = $super.nq.call(this, clay, kind, asleep, drops);
    }
    return tmp;
  };
  protoOf(Scene).pq = function (rx, ry, roll, slash) {
    var s = 1.0;
    b(this, 'seed').wm(0.0, 0.0, 0.0, 0.0, s, 0.0, roll);
    on(this, 'face', 0.0, 0.0, roll, 0.0, 0.0, 0.0);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var k = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var ex = k * 0.118;
      on(this, 'eye', 0.0, 0.0, roll, ex, 0.035, 0.392, 1.08);
      on(this, 'pupil', 0.0, 0.0, roll, ex - k * 0.006 + 0.008, 0.05, 0.43, 1.12);
    }
    on(this, 'smile', 0.0, 0.0, roll, 0.0, -0.135, 0.418, 1.05);
    on(this, 'sprout', 0.0, 0.0, roll, 0.0, 0.41, 0.0, 1.25);
    if (ry > 0) {
      var v = new RopeView(0, ry);
      var tmp = -0.4;
      // Inline function 'kotlin.math.sin' call
      var tmp_0 = tmp * Math.sin(roll);
      // Inline function 'kotlin.math.cos' call
      var tmp$ret$2 = Math.cos(roll);
      v.qq(rx, ry, tmp_0, 0.4 * tmp$ret$2);
      var inductionVariable_0 = 1;
      var last_0 = v.bf_1 - 1 | 0;
      if (inductionVariable_0 < last_0)
        do {
          var i = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var _array__4zh2yp = v.cf_1;
          var tmp_1 = _array__4zh2yp[i];
          // Inline function 'kotlin.math.sin' call
          var x = i * 0.52;
          _array__4zh2yp[i] = tmp_1 + 0.05 * Math.sin(x);
        }
         while (inductionVariable_0 < last_0);
      cord(this, v);
    }
    if (slash) {
      var inductionVariable_1 = 0;
      if (inductionVariable_1 <= 11)
        do {
          var i_0 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var k_0 = i_0 / 11.0;
          var tmp_2 = _get_parts__cy9fyn(this);
          var tmp_3 = rx * 0.5 - 1.0 + 2.0 * k_0;
          var tmp_4 = ry * 0.52 - 0.42 + 0.84 * k_0;
          var tmp_5 = 0.25 + 0.75 * k_0;
          // Inline function 'kotlin.math.atan2' call
          var tmp$ret$4 = Math.atan2(0.84, 2.0);
          tmp_2.wm(tmp_3, tmp_4, 0.85, 0.13, 1.0, 1.0, 1.0, tmp_5, tmp$ret$4 - 1.5708, 9.0);
        }
         while (inductionVariable_1 <= 11);
    }
  };
  protoOf(Scene).rq = function (k) {
    switch (k) {
      case 0:
        b(this, 'bell').wm(0.0, 0.0, 0.0, 0.0, 1.0, 0.0, 0.25);
        break;
      case 1:
        b(this, 'shroom').wm(0.0, 0.0, 0.0, 0.0, 1.0);
        break;
      case 2:
        b(this, 'burrow').wm(0.0, 0.0, 0.0, 0.0, 1.0, VOID, VOID, VOID, 1.0, 0.6, 0.24);
        break;
      case 3:
        b(this, 'rail').wm(0.0, 0.0, -0.12, 0.0, 1.0, VOID, VOID, VOID, VOID, VOID, VOID, VOID, 1.1);
        b(this, 'bug').wm(0.1, 0.0, 0.02, 0.25, 1.15);
        break;
      case 4:
        b(this, 'worm').wm(0.0, 0.0, 0.0, 0.0, 1.3, 0.0, 1.3);
        break;
      case 5:
        b(this, 'lamp').wm(0.0, 0.0, 0.0, 0.0, 1.0, VOID, VOID, VOID, 0.2, 0.24, 0.56);
        b(this, 'moony').wm(0.0, 0.0, 0.07, 0.0, 1.0, 0.0, 0.12);
        break;
      case 6:
        spikes(this, 0.0, 0.0, 0.5, 0.8);
        b(this, 'hub').wm(0.0, 0.0, 0.06, 0.0, 1.0);
        break;
      default:
        b(this, 'fluff').wm(0.0, 0.0, 0.0, 0.3, 1.0);
        break;
    }
  };
  protoOf(Scene).xo = function (x, y, z, scale, t, kind, drops) {
    var up = pop(this, t / 0.42);
    var tall = (1.12 + 0.1 * drops) * scale;
    // Inline function 'kotlin.math.sin' call
    var x_0 = this.eb_1 * 1.7 + x;
    var tmp = 0.05 * Math.sin(x_0);
    // Inline function 'kotlin.math.min' call
    var sway = tmp * Math.min(1.0, t);
    b(this, 'stem').wm(x, y, z, 0.0, tall / 1.0 * up, VOID, VOID, VOID, VOID, VOID, VOID, VOID, VOID, sway);
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([-1, 1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var k = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var g = pop(this, (t - 0.15 - 0.06 * k) / 0.4);
      if (g > 0) {
        var tmp_0 = b(this, 'leaf');
        var tmp_1 = x + sway * 0.1;
        var tmp_2 = y + tall * (0.36 + 0.1 * k) * up;
        var tmp_3 = z + 0.04;
        var tmp_4 = 0.25 * k;
        var tmp_5 = scale * g * 0.95;
        var tmp_6 = -k | 0;
        // Inline function 'kotlin.math.sin' call
        var x_1 = this.eb_1 * 1.7;
        var tmp$ret$3 = Math.sin(x_1);
        tmp_0.wm(tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, 0.35, tmp_6 * (1.05 - 0.1 * tmp$ret$3), 0.0);
      }
    }
    var open = pop(this, (t - 0.2) / 0.55);
    if (open <= 0)
      return Unit_instance;
    var hx = x + sway * tall * tall;
    var hy = y + tall * up;
    var hz = z + 0.12;
    var tmp_7 = get_BLOOMS();
    var tmp0 = imul(kind, 5);
    // Inline function 'kotlin.mod' call
    var other = get_BLOOMS().length;
    var r = tmp0 % other | 0;
    var c = tmp_7[r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0];
    var tmp_8 = get_BLOOMS();
    var tmp0_0 = imul(kind, 5) + 3 | 0;
    // Inline function 'kotlin.mod' call
    var other_0 = get_BLOOMS().length;
    var r_0 = tmp0_0 % other_0 | 0;
    var c2 = tmp_8[r_0 + (other_0 & ((r_0 ^ other_0) & (r_0 | (-r_0 | 0))) >> 31) | 0];
    // Inline function 'kotlin.intArrayOf' call
    var tmp_9 = new Int32Array([6, 8, 7, 9]);
    // Inline function 'kotlin.mod' call
    var r_1 = kind % 4 | 0;
    var n = tmp_9[r_1 + (4 & ((r_1 ^ 4) & (r_1 | (-r_1 | 0))) >> 31) | 0];
    var size = scale * (0.72 + 0.12 * drops);
    // Inline function 'kotlin.math.sin' call
    var x_2 = this.eb_1 * 1.3;
    var turn = 0.06 * Math.sin(x_2);
    var inductionVariable_0 = 0;
    var last_0 = drops > 1 ? 1 : 0;
    if (inductionVariable_0 <= last_0)
      do {
        var layer = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < n)
          do {
            var k_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var a = (k_0 + layer * 0.5) * 6.2832 / n + turn;
            var s = size * (layer === 0 ? 1.0 : 0.68);
            var r_2 = layer === 0 ? c : drops > 2 ? c2 : c;
            var tmp_10 = b(this, 'petal');
            // Inline function 'kotlin.math.sin' call
            var tmp_11 = hx - Math.sin(a) * 0.1 * size;
            // Inline function 'kotlin.math.cos' call
            var tmp$ret$10 = Math.cos(a);
            tmp_10.wm(tmp_11, hy + tmp$ret$10 * 0.1 * size, hz + layer * 0.07, 0.0, s * open, (layer === 0 ? 0.14 : 0.45) + (1 - open) * 1.2, a, 0.0, red(r_2), green(r_2), blue(r_2), layer === 0 ? 0.0 : 0.08);
          }
           while (inductionVariable_1 < n);
      }
       while (!(layer === last_0));
    b(this, 'heart').wm(hx, hy, hz + 0.1, 0.0, size * open * 0.92, 0.0, turn);
  };
  var properties_initialized_Scene_kt_8ymtvo;
  function _init_properties_Scene_kt__amsuee() {
    if (!properties_initialized_Scene_kt_8ymtvo) {
      properties_initialized_Scene_kt_8ymtvo = true;
      MESHES = listOf_0(['seed', 'face', 'eye', 'pupil', 'lid', 'smile', 'mouth', 'sprout', 'pot', 'knob', 'reel', 'rail', 'bug', 'fluff', 'stem', 'leaf', 'shroom', 'bramble', 'thorn', 'hub', 'bell', 'burrow', 'plank', 'lamp', 'sunny', 'moony', 'drop', 'worm', 'petal', 'heart', 'shelf', 'cord']);
    }
  }
  function of$see(x0, x1, y0, y1, x, y, rx, ry) {
    ry = ry === VOID ? rx : ry;
    var tmp0 = x0._v;
    // Inline function 'kotlin.math.min' call
    var b = x - rx;
    x0._v = Math.min(tmp0, b);
    var tmp0_0 = x1._v;
    // Inline function 'kotlin.math.max' call
    var b_0 = x + rx;
    x1._v = Math.max(tmp0_0, b_0);
    var tmp0_1 = y0._v;
    // Inline function 'kotlin.math.min' call
    var b_1 = y - ry;
    y0._v = Math.min(tmp0_1, b_1);
    var tmp0_2 = y1._v;
    // Inline function 'kotlin.math.max' call
    var b_2 = y + ry;
    y1._v = Math.max(tmp0_2, b_2);
  }
  function Frame() {
  }
  protoOf(Frame).na = function (l) {
    var x0 = {_v: l.ja_1 - 1.0};
    var x1 = {_v: l.ja_1 + 1.0};
    var y0 = {_v: l.ka_1 - 1.45};
    var y1 = {_v: l.ka_1 + 1.9};
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (l.ia_1[imul(2, k)] > -50) {
          of$see(x0, x1, y0, y1, l.ia_1[imul(2, k)], l.ia_1[imul(2, k) + 1 | 0], 0.45);
        }
      }
       while (inductionVariable <= 2);
    var _iterator__ex2g4s = l.ha_1.f();
    while (_iterator__ex2g4s.g()) {
      var t = _iterator__ex2g4s.h();
      switch (t.oo_1.p1_1) {
        case 2:
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, 0.5);
          of$see(x0, x1, y0, y1, t.po_1 + t.uo_1, t.qo_1 + t.vo_1, 0.5);
          break;
        case 9:
        case 5:
          // Inline function 'kotlin.math.abs' call

          var x = t.ro_1;
          var tmp = Math.abs(x) * t.to_1 + 0.3;
          // Inline function 'kotlin.math.abs' call

          var x_0 = t.so_1;
          var tmp$ret$1 = Math.abs(x_0);
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, tmp, tmp$ret$1 * t.to_1 + 0.3);
          break;
        case 6:
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, t.to_1 + 0.25);
          break;
        case 1:
          // Inline function 'kotlin.math.min' call

          var a = t.to_1;
          var tmp$ret$2 = Math.min(a, 1.6);
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, tmp$ret$2);
          break;
        case 0:
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, 0.35);
          break;
        case 7:
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, 1.0);
          break;
        default:
          of$see(x0, x1, y0, y1, t.po_1, t.qo_1, 0.75);
          break;
      }
    }
    var w = new World(l);
    var k_0 = 0;
    of$see(x0, x1, y0, y1, w.sq(), w.tq(), 0.7);
    while (w.lo() === 0 && w.uq() < 9000) {
      while (k_0 < l.la_1.i() && l.la_1.o(k_0).vq_1 <= w.uq()) {
        var _unary__edvuaz = k_0;
        k_0 = _unary__edvuaz + 1 | 0;
        w.xq(l.la_1.o(_unary__edvuaz).wq_1);
      }
      w.yq();
      if ((w.uq() % 6 | 0) === 0) {
        of$see(x0, x1, y0, y1, w.sq(), w.tq(), 0.5);
      }
    }
    var cx = (x0._v + x1._v) / 2;
    // Inline function 'kotlin.math.max' call
    var a_0 = x1._v - x0._v;
    var wide = Math.max(a_0, 7.2) / 2 + 0.12;
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([cx - wide, y0._v - 0.1, cx + wide, y1._v + 0.1]);
  };
  var Frame_instance;
  function Frame_getInstance() {
    return Frame_instance;
  }
  function next($this) {
    $this.cm_1 = add($this.cm_1, new Long(2135587861, -1640531527));
    return $this.cm_1;
  }
  function SplittableRandom(seed) {
    this.cm_1 = seed;
  }
  protoOf(SplittableRandom).zq = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 30)), new Long(484763065, -1084733587));
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 27)), new Long(321982955, -1798288965));
    return bitwiseXor(z, shiftRightUnsigned(z, 31));
  };
  protoOf(SplittableRandom).o6 = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 33)), new Long(2039940597, 1655298541));
    return convertToInt(shiftRightUnsigned(multiply(bitwiseXor(z, shiftRightUnsigned(z, 28)), new Long(-930335309, -886779739)), 32));
  };
  protoOf(SplittableRandom).em = function (bound) {
    var r = this.o6();
    var m = bound - 1 | 0;
    if ((bound & m) === 0)
      return r & m;
    var u = r >>> 1 | 0;
    while (true) {
      r = u % bound | 0;
      if (((u + m | 0) - r | 0) >= 0)
        return r;
      u = this.o6() >>> 1 | 0;
    }
  };
  protoOf(SplittableRandom).dm = function () {
    var tmp0 = shiftRightUnsigned(this.zq(), 11);
    // Inline function 'kotlin.Long.times' call
    var other = 1.1102230246251565E-16;
    return toNumber(tmp0) * other;
  };
  function ByteReader(d, at) {
    at = at === VOID ? 0 : at;
    this.ar_1 = d;
    this.br_1 = at;
  }
  protoOf(ByteReader).cr = function () {
    var _unary__edvuaz = this.br_1;
    this.br_1 = _unary__edvuaz + 1 | 0;
    return this.ar_1[_unary__edvuaz] & 255;
  };
  protoOf(ByteReader).dr = function () {
    return toShort(this.cr() << 8 | this.cr());
  };
  protoOf(ByteReader).er = function () {
    return this.dr() & 65535;
  };
  function read$f($i) {
    return $i.dr() / 100.0;
  }
  function read$u($i) {
    return $i.dr() / 10000.0;
  }
  function Companion_16() {
  }
  protoOf(Companion_16).fr = function (i) {
    var w = i.cr();
    var h = i.cr();
    var x = read$f(i);
    var y = read$f(i);
    var px = read$f(i);
    var py = read$f(i);
    var tmp = 0;
    var tmp_0 = new Float64Array(6);
    while (tmp < 6) {
      tmp_0[tmp] = read$f(i);
      tmp = tmp + 1 | 0;
    }
    var d = tmp_0;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = i.cr();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var k = get_entries_0().o(i.cr());
        var tmp$ret$5 = new Thing(k, read$f(i), read$f(i), read$u(i), read$u(i), read$f(i), read$f(i), read$f(i));
        list.n(tmp$ret$5);
      }
       while (inductionVariable < size);
    var t = list;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size_0 = i.cr();
    var list_0 = ArrayList_init_$Create$_0(size_0);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp$ret$10 = new Deed(i.er(), i.cr());
        list_0.n(tmp$ret$10);
      }
       while (inductionVariable_0 < size_0);
    return new Level(w, h, x, y, t, d, px, py, list_0);
  };
  protoOf(Companion_16).x9 = function (b) {
    var i = new ByteReader(b);
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = i.er();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$4 = Companion_instance_16.fr(i);
        list.n(tmp$ret$4);
      }
       while (inductionVariable < size);
    return list;
  };
  var Companion_instance_16;
  function Companion_getInstance_16() {
    return Companion_instance_16;
  }
  function Level(world, hard, x, y, things, drops, potX, potY, deeds) {
    this.da_1 = world;
    this.ea_1 = hard;
    this.fa_1 = x;
    this.ga_1 = y;
    this.ha_1 = things;
    this.ia_1 = drops;
    this.ja_1 = potX;
    this.ka_1 = potY;
    this.la_1 = deeds;
  }
  protoOf(Level).uf = function () {
    return this.ea_1 & 15;
  };
  protoOf(Level).ma = function () {
    // Inline function 'kotlin.let' call
    var it = this.ea_1 >> 4;
    return it === 0 ? 5 : it;
  };
  function Thing(kind, x, y, ux, uy, size, more, last) {
    ux = ux === VOID ? 0.0 : ux;
    uy = uy === VOID ? 1.0 : uy;
    size = size === VOID ? 0.0 : size;
    more = more === VOID ? 0.0 : more;
    last = last === VOID ? 0.0 : last;
    this.oo_1 = kind;
    this.po_1 = x;
    this.qo_1 = y;
    this.ro_1 = ux;
    this.so_1 = uy;
    this.to_1 = size;
    this.uo_1 = more;
    this.vo_1 = last;
  }
  protoOf(Thing).gr = function () {
    return this.oo_1.equals(Kind_PEG_getInstance()) || this.oo_1.equals(Kind_RING_getInstance()) || this.oo_1.equals(Kind_BUG_getInstance());
  };
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    Kind_PEG_instance = new Kind('PEG', 0);
    Kind_RING_instance = new Kind('RING', 1);
    Kind_BUG_instance = new Kind('BUG', 2);
    Kind_PUFF_instance = new Kind('PUFF', 3);
    Kind_SHROOM_instance = new Kind('SHROOM', 4);
    Kind_THORN_instance = new Kind('THORN', 5);
    Kind_WHEEL_instance = new Kind('WHEEL', 6);
    Kind_BELL_instance = new Kind('BELL', 7);
    Kind_HOLE_instance = new Kind('HOLE', 8);
    Kind_PLANK_instance = new Kind('PLANK', 9);
    Kind_MOON_instance = new Kind('MOON', 10);
  }
  var Kind_PEG_instance;
  var Kind_RING_instance;
  var Kind_BUG_instance;
  var Kind_PUFF_instance;
  var Kind_SHROOM_instance;
  var Kind_THORN_instance;
  var Kind_WHEEL_instance;
  var Kind_BELL_instance;
  var Kind_HOLE_instance;
  var Kind_PLANK_instance;
  var Kind_MOON_instance;
  function values_0() {
    static_init_4();
    return [Kind_PEG_getInstance(), Kind_RING_getInstance(), Kind_BUG_getInstance(), Kind_PUFF_getInstance(), Kind_SHROOM_getInstance(), Kind_THORN_getInstance(), Kind_WHEEL_getInstance(), Kind_BELL_getInstance(), Kind_HOLE_getInstance(), Kind_PLANK_getInstance(), Kind_MOON_getInstance()];
  }
  function get_entries_0() {
    static_init_4();
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var $ENTRIES_0;
  function Kind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Deed(step, code) {
    this.vq_1 = step;
    this.wq_1 = code;
  }
  function Kind_PEG_getInstance() {
    static_init_4();
    return Kind_PEG_instance;
  }
  function Kind_RING_getInstance() {
    static_init_4();
    return Kind_RING_instance;
  }
  function Kind_BUG_getInstance() {
    static_init_4();
    return Kind_BUG_instance;
  }
  function Kind_PUFF_getInstance() {
    static_init_4();
    return Kind_PUFF_instance;
  }
  function Kind_SHROOM_getInstance() {
    static_init_4();
    return Kind_SHROOM_instance;
  }
  function Kind_THORN_getInstance() {
    static_init_4();
    return Kind_THORN_instance;
  }
  function Kind_WHEEL_getInstance() {
    static_init_4();
    return Kind_WHEEL_instance;
  }
  function Kind_BELL_getInstance() {
    static_init_4();
    return Kind_BELL_instance;
  }
  function Kind_HOLE_getInstance() {
    static_init_4();
    return Kind_HOLE_instance;
  }
  function Kind_PLANK_getInstance() {
    static_init_4();
    return Kind_PLANK_instance;
  }
  function Kind_MOON_getInstance() {
    static_init_4();
    return Kind_MOON_instance;
  }
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    Phase_PLAY_instance_0 = new Phase_0('PLAY', 0);
    Phase_BACK_instance = new Phase_0('BACK', 1);
    Phase_WAIT_instance = new Phase_0('WAIT', 2);
    Phase_WON_instance_0 = new Phase_0('WON', 3);
    Phase_LOST_instance_0 = new Phase_0('LOST', 4);
  }
  var Phase_PLAY_instance_0;
  var Phase_BACK_instance;
  var Phase_WAIT_instance;
  var Phase_WON_instance_0;
  var Phase_LOST_instance_0;
  function Phase_0(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function record($this) {
    if ($this.ae_1 === 4500) {
      var inductionVariable = $this.de_1.i() - 1 | 0;
      if (0 <= inductionVariable)
        do {
          var i = inductionVariable;
          inductionVariable = inductionVariable + -1 | 0;
          var _array__4zh2yp = $this.de_1;
          _array__4zh2yp.c2(i, _array__4zh2yp.o(i) - 1 | 0);
          if (_array__4zh2yp.o(i) < 0) {
            $this.de_1.j2(i);
          }
        }
         while (0 <= inductionVariable);
    } else {
      $this.ae_1 = $this.ae_1 + 1 | 0;
    }
    $this.be_1 = ($this.be_1 + 1 | 0) % 4500 | 0;
    $this.ed_1.hr($this.zd_1, imul($this.be_1, $this.yd_1));
  }
  function restore($this, back) {
    // Inline function 'kotlin.math.min' call
    var b = $this.ae_1 - 1 | 0;
    var k = Math.min(back, b);
    if (k > 0) {
      $this.be_1 = (($this.be_1 - k | 0) + 4500 | 0) % 4500 | 0;
      $this.ae_1 = $this.ae_1 - k | 0;
    }
    $this.ed_1.ir($this.zd_1, imul($this.be_1, $this.yd_1));
    $l$loop: while (true) {
      var tmp;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!$this.de_1.p()) {
        tmp = last($this.de_1) >= $this.ae_1;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      $this.de_1.j2($this.de_1.i() - 1 | 0);
    }
    $this.ld_1 = 0.0;
    look($this);
  }
  function ax($this, i) {
    return $this.ed_1.ap(i);
  }
  function ay($this, i) {
    return $this.ed_1.bp(i);
  }
  function tie($this) {
    $this.gd_1.h3();
    var inductionVariable = 0;
    var last = $this.ed_1.of_1.i() - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.ed_1.yo(i)) {
          var tmp0 = $this.gd_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element = view($this, i);
          tmp0.n(element);
        }
      }
       while (inductionVariable <= last);
  }
  function view($this, i) {
    // Inline function 'kotlin.math.max' call
    var a = $this.ed_1.of_1.o(i).to_1;
    var tmp$ret$0 = Math.max(a, 0.2);
    var r = new RopeView(i, tmp$ret$0);
    r.qq(ax($this, i), ay($this, i), $this.ed_1.sq(), $this.ed_1.tq());
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 40)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        r.jr(1 / 60.0, ax($this, i), ay($this, i), $this.ed_1.sq(), $this.ed_1.tq());
      }
       while (inductionVariable < 40);
    return r;
  }
  function look($this) {
    $this.jd_1 = $this.ed_1.sq();
    $this.kd_1 = $this.ed_1.tq();
    $this.md_1[0] = $this.ed_1.sq();
    $this.md_1[1] = $this.ed_1.tq();
  }
  function run($this, dt) {
    var tmp = $this;
    var tmp_0 = $this.ld_1;
    // Inline function 'kotlin.math.min' call
    tmp.ld_1 = tmp_0 + Math.min(dt, 0.05) * 240;
    $l$loop: while ($this.ld_1 >= 1) {
      $this.ld_1 = $this.ld_1 - 1.0;
      $this.md_1[0] = $this.ed_1.sq();
      $this.md_1[1] = $this.ed_1.tq();
      if ($this.hd_1.equals(Phase_PLAY_getInstance_0())) {
        auto($this);
        if ($this.hd_1.equals(Phase_WAIT_getInstance())) {
          $this.ld_1 = 0.0;
          break $l$loop;
        }
      }
      $this.ed_1.yq();
      if ($this.hd_1.equals(Phase_PLAY_getInstance_0())) {
        $this.ce_1 = $this.ce_1 + 1 | 0;
        if ($this.ce_1 >= 4) {
          $this.ce_1 = 0;
          record($this);
        }
        if (!($this.ed_1.lo() === 0)) {
          $this.hd_1 = $this.ed_1.lo() === 1 ? Phase_WON_getInstance_0() : Phase_LOST_getInstance_0();
          $this.nd_1 = 0.0;
          $this.ne_1 = -1;
        }
      }
    }
    var tmp_1;
    var tmp_2;
    if ($this.ed_1.wo() < 0) {
      var tmp0 = $this.ed_1.sq() - $this.md_1[0];
      // Inline function 'kotlin.math.hypot' call
      var y = $this.ed_1.tq() - $this.md_1[1];
      tmp_2 = hypot(tmp0, y) > 0.5;
    } else {
      tmp_2 = false;
    }
    if (tmp_2) {
      tmp_1 = true;
    } else {
      tmp_1 = $this.ed_1.lo() === 1;
    }
    if (tmp_1) {
      $this.jd_1 = $this.ed_1.sq();
      $this.kd_1 = $this.ed_1.tq();
    } else {
      var t = $this.ld_1;
      $this.jd_1 = $this.md_1[0] + ($this.ed_1.sq() - $this.md_1[0]) * t;
      $this.kd_1 = $this.md_1[1] + ($this.ed_1.tq() - $this.md_1[1]) * t;
    }
    var inductionVariable = 0;
    var last = $this.fd_1.xe_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var id = $this.fd_1.we_1[i];
        switch ($this.fd_1.re_1[i].p1_1) {
          case 0:
            var tmp0_0 = $this.gd_1;
            var tmp$ret$2;
            $l$block: {
              // Inline function 'kotlin.collections.firstOrNull' call
              var _iterator__ex2g4s = tmp0_0.f();
              while (_iterator__ex2g4s.g()) {
                var element = _iterator__ex2g4s.h();
                if (element.ze_1 === id && element.jf_1 < 0) {
                  tmp$ret$2 = element;
                  break $l$block;
                }
              }
              tmp$ret$2 = null;
            }

            var tmp1_safe_receiver = tmp$ret$2;
            if (tmp1_safe_receiver == null)
              null;
            else {
              // Inline function 'kotlin.let' call
              var tmp0_elvis_lhs = $this.he_1;
              tmp1_safe_receiver.kr(tmp0_elvis_lhs == null ? tmp1_safe_receiver.bf_1 / 2 | 0 : tmp0_elvis_lhs);
              $this.fd_1.se_1[i] = tmp1_safe_receiver.cf_1[tmp1_safe_receiver.jf_1];
              $this.fd_1.te_1[i] = tmp1_safe_receiver.df_1[tmp1_safe_receiver.jf_1];
            }

            $this.he_1 = null;
            break;
          case 14:
            $this.fd_1.re_1[i] = Cue_CATCH_getInstance();
            break;
          case 3:
            var tmp0_1 = $this.gd_1;
            var tmp$ret$6;
            $l$block_0: {
              // Inline function 'kotlin.collections.firstOrNull' call
              var _iterator__ex2g4s_0 = tmp0_1.f();
              while (_iterator__ex2g4s_0.g()) {
                var element_0 = _iterator__ex2g4s_0.h();
                if (element_0.ze_1 === id && element_0.jf_1 < 0) {
                  tmp$ret$6 = element_0;
                  break $l$block_0;
                }
              }
              tmp$ret$6 = null;
            }

            var tmp2_safe_receiver = tmp$ret$6;
            if (tmp2_safe_receiver == null)
              null;
            else {
              tmp2_safe_receiver.kr(1);
            }

            break;
          case 2:
            removeAll($this.gd_1, Play$run$lambda(id));
            var tmp0_2 = $this.gd_1;
            // Inline function 'kotlin.also' call

            var this_0 = view($this, id);
            this_0.kf_1 = 1.0;
            // Inline function 'kotlin.collections.plusAssign' call

            tmp0_2.n(this_0);
            $this.wd_1[id] = 1.0;
            break;
          case 6:
          case 8:
          case 9:
          case 10:
          case 11:
          case 12:
          case 4:
          case 5:
            if (0 <= id ? id <= ($this.wd_1.length - 1 | 0) : false) {
              $this.wd_1[id] = 1.0;
              if ($this.fd_1.re_1[i].equals(Cue_WARP_getInstance())) {
                var tmp3_safe_receiver = getOrNull_0($this.ed_1.of_1, id);
                if (tmp3_safe_receiver == null)
                  null;
                else {
                  // Inline function 'kotlin.let' call
                  if (tmp3_safe_receiver.uo_1 === 0.0 && (id + 1 | 0) < $this.wd_1.length) {
                    $this.wd_1[id + 1 | 0] = 1.0;
                  } else if (id > 0) {
                    $this.wd_1[id - 1 | 0] = 1.0;
                  }
                }
              }
            }

            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  }
  function cross($this, ax, ay, bx, by, cx, cy, dx, dy) {
    return cross$side(ax, ay, bx, by, cx, cy) * cross$side(ax, ay, bx, by, dx, dy) <= 0 && cross$side(cx, cy, dx, dy, ax, ay) * cross$side(cx, cy, dx, dy, bx, by) <= 0;
  }
  function near($this, x, y, ax, ay, bx, by) {
    var dx = bx - ax;
    var dy = by - ay;
    var t = coerceIn_0(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy + 1.0E-6), 0.0, 1.0);
    var tmp0 = x - ax - dx * t;
    // Inline function 'kotlin.math.hypot' call
    var y_0 = y - ay - dy * t;
    return hypot(tmp0, y_0);
  }
  function slice($this, i, knot) {
    $this.he_1 = knot;
    return act($this, imul(2, i));
  }
  function act($this, code) {
    if ($this.oh() && (!(code === _get_wanted__ep3z5w($this)) || $this.ne_1 < 0) || (!$this.hd_1.equals(Phase_PLAY_getInstance_0()) && !$this.hd_1.equals(Phase_WAIT_getInstance())))
      return false;
    $this.lr();
    if (!$this.ed_1.xq(code))
      return false;
    var tmp0 = $this.de_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = $this.ae_1;
    tmp0.n(element);
    $this.sd_1 = true;
    if ($this.me_1 >= 0) {
      $this.me_1 = $this.me_1 + 1 | 0;
      $this.ne_1 = -1;
    }
    if ((code & 1) === 1) {
      $this.wd_1[code >> 1] = 1.0;
    }
    return true;
  }
  function _get_wanted__ep3z5w($this) {
    var tmp0_safe_receiver = getOrNull_0($this.cd_1.la_1, $this.me_1);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.wq_1;
    return tmp1_elvis_lhs == null ? -1 : tmp1_elvis_lhs;
  }
  function auto($this) {
    if ($this.oh() && $this.ed_1.uq() >= $this.cd_1.la_1.o($this.me_1).vq_1 && $this.ne_1 < 0)
      $this.ne_1 = _get_wanted__ep3z5w($this);
    if ($this.ne_1 >= 0) {
      $this.hd_1 = Phase_WAIT_getInstance();
    }
  }
  function Companion_17() {
    this.mr_1 = 4500;
    this.nr_1 = 0.5;
  }
  var Companion_instance_17;
  function Companion_getInstance_17() {
    return Companion_instance_17;
  }
  function Play$update$lambda(it) {
    return it.if_1 <= 0.0;
  }
  function Play$update$lambda_0(this$0) {
    return function (it) {
      return it.jf_1 >= 0 || !this$0.ed_1.yo(it.ze_1);
    };
  }
  function Play$run$lambda($id) {
    return function (it) {
      return it.ze_1 === $id;
    };
  }
  function cross$side(px, py, qx, qy, rx, ry) {
    return (qx - px) * (ry - py) - (qy - py) * (rx - px);
  }
  function Phase_PLAY_getInstance_0() {
    static_init_5();
    return Phase_PLAY_instance_0;
  }
  function Phase_BACK_getInstance() {
    static_init_5();
    return Phase_BACK_instance;
  }
  function Phase_WAIT_getInstance() {
    static_init_5();
    return Phase_WAIT_instance;
  }
  function Phase_WON_getInstance_0() {
    static_init_5();
    return Phase_WON_instance_0;
  }
  function Phase_LOST_getInstance_0() {
    static_init_5();
    return Phase_LOST_instance_0;
  }
  function Play(level, number) {
    number = number === VOID ? 0 : number;
    this.cd_1 = level;
    this.dd_1 = number;
    this.ed_1 = new World(this.cd_1);
    this.fd_1 = new Cues();
    this.gd_1 = ArrayList_init_$Create$();
    this.hd_1 = Phase_PLAY_getInstance_0();
    this.id_1 = true;
    this.jd_1 = this.cd_1.fa_1;
    this.kd_1 = this.cd_1.ga_1;
    this.ld_1 = 0.0;
    this.md_1 = new Float64Array(2);
    this.nd_1 = 0.0;
    this.od_1 = 0.0;
    this.pd_1 = 0;
    this.qd_1 = false;
    this.rd_1 = 0;
    this.sd_1 = false;
    this.td_1 = false;
    this.ud_1 = 0.0;
    this.vd_1 = 0.0;
    this.wd_1 = new Float32Array(this.cd_1.ha_1.i());
    this.xd_1 = new Float32Array(3);
    this.yd_1 = this.ed_1.qf_1.length;
    this.zd_1 = new Float64Array(imul(this.yd_1, 4500));
    this.ae_1 = 0;
    this.be_1 = 0;
    this.ce_1 = 0;
    this.de_1 = ArrayList_init_$Create$();
    this.ee_1 = 0.0;
    this.fe_1 = 0.0;
    this.ge_1 = -1;
    this.ed_1.rf_1 = this.fd_1;
    record(this);
    tie(this);
    this.he_1 = null;
    this.ie_1 = 0.0;
    this.je_1 = 0.0;
    this.ke_1 = 0.0;
    this.le_1 = false;
    this.me_1 = -1;
    this.ne_1 = -1;
  }
  protoOf(Play).bh = function () {
    return this.ae_1 > 2 && !this.hd_1.equals(Phase_WON_getInstance_0());
  };
  protoOf(Play).jg = function () {
    this.ed_1.or();
    this.ae_1 = 0;
    this.be_1 = 0;
    this.de_1.h3();
    record(this);
    tie(this);
    this.hd_1 = Phase_PLAY_getInstance_0();
    this.ld_1 = 0.0;
    this.nd_1 = 0.0;
    this.ud_1 = 0.0;
    this.vd_1 = 0.0;
    fill_0(this.wd_1, 0.0);
    fill_0(this.xd_1, 0.0);
    this.me_1 = -1;
    this.ne_1 = -1;
    this.pd_1 = 0;
    this.qd_1 = false;
    this.sd_1 = false;
    this.rd_1 = this.rd_1 + 1 | 0;
    look(this);
  };
  protoOf(Play).kq = function (real) {
    var dt = this.td_1 && (this.hd_1.equals(Phase_PLAY_getInstance_0()) || this.hd_1.equals(Phase_LOST_getInstance_0())) ? real * 0.5 : real;
    this.od_1 = this.od_1 + dt;
    var inductionVariable = 0;
    var last = this.wd_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _array__4zh2yp = this.wd_1;
        var tmp = _array__4zh2yp[i];
        // Inline function 'kotlin.math.exp' call
        var x = -dt * 6.0;
        _array__4zh2yp[i] = tmp * Math.exp(x);
      }
       while (inductionVariable <= last);
    switch (this.hd_1.p1_1) {
      case 0:
        run(this, dt);
        break;
      case 1:
        var tmp_0 = this;
        var tmp0 = this.fe_1 + dt * (this.ge_1 >= 0 ? 9.0 : 1.6);
        // Inline function 'kotlin.math.min' call

        var b = this.ge_1 >= 0 ? 7.0 : 3.4;
        tmp_0.fe_1 = Math.min(tmp0, b);
        this.ee_1 = this.ee_1 + dt * 60 * this.fe_1;
        var k = numberToInt(this.ee_1);
        if (k > 0) {
          this.ee_1 = this.ee_1 - k;
          var tmp_1;
          if (this.ge_1 >= 0) {
            // Inline function 'kotlin.math.min' call
            var b_0 = this.ae_1 - this.ge_1 | 0;
            tmp_1 = Math.min(k, b_0);
          } else {
            tmp_1 = k;
          }
          restore(this, tmp_1);
          if (this.ae_1 <= 1 || (this.ge_1 >= 0 && this.ae_1 <= this.ge_1)) {
            this.zg();
          }
        }

        break;
      case 2:
        break;
      case 3:
        var was = this.nd_1;
        this.nd_1 = this.nd_1 + dt;
        run(this, dt);
        if (was < 0.42 && this.nd_1 >= 0.42) {
          this.fd_1.pr(Cue_BLOOM_getInstance(), this.cd_1.ja_1, this.cd_1.ka_1 + 1.35);
        }

        if (was < 0.8 && this.nd_1 >= 0.8) {
          this.fd_1.pr(Cue_WIN_getInstance(), this.cd_1.ja_1, this.cd_1.ka_1 + 1.35, 0, this.ed_1.tf());
        }

        break;
      case 4:
        this.nd_1 = this.nd_1 + dt;
        run(this, dt);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    var b_1 = this.ed_1.qf_1;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 2)
      do {
        var d = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp_2;
        if ((this.ed_1.qr() >> d & 1) === 1) {
          // Inline function 'kotlin.math.min' call
          var b_2 = this.xd_1[d] + dt * 3.2;
          tmp_2 = Math.min(1.0, b_2);
        } else {
          tmp_2 = 0.0;
        }
        this.xd_1[d] = tmp_2;
      }
       while (inductionVariable_0 <= 2);
    var tmp0_0 = this.gd_1;
    var tmp$ret$4;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_3;
      if (isInterface(tmp0_0, Collection)) {
        tmp_3 = tmp0_0.p();
      } else {
        tmp_3 = false;
      }
      if (tmp_3) {
        tmp$ret$4 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0_0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.jf_1 < 0) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$4 = count;
    }
    var hang = tmp$ret$4;
    var v = b_1[2];
    if (this.hd_1.equals(Phase_PLAY_getInstance_0()) || this.hd_1.equals(Phase_LOST_getInstance_0())) {
      if (hang > 0 || this.ed_1.wo() >= 0) {
        var tmp0_1 = this.gd_1;
        var tmp$ret$6;
        $l$block_0: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s_0 = tmp0_1.f();
          while (_iterator__ex2g4s_0.g()) {
            var element_0 = _iterator__ex2g4s_0.h();
            if (element_0.jf_1 < 0) {
              tmp$ret$6 = element_0;
              break $l$block_0;
            }
          }
          tmp$ret$6 = null;
        }
        var r = tmp$ret$6;
        var tmp_4;
        if (!(r == null)) {
          var tmp0_2 = r.df_1[r.bf_1 - 2 | 0] - this.kd_1;
          // Inline function 'kotlin.math.atan2' call
          var x_0 = r.cf_1[r.bf_1 - 2 | 0] - this.jd_1;
          var a = Math.atan2(tmp0_2, x_0) - 1.5708;
          tmp_4 = coerceIn_0(hang > 1 ? a * 0.35 : a, -1.1, 1.1);
        } else {
          tmp_4 = -v * 0.06;
        }
        var want = tmp_4;
        this.vd_1 = this.vd_1 + (want - this.ud_1) * 90.0 * dt;
        var tmp_5 = this;
        var tmp_6 = this.vd_1;
        // Inline function 'kotlin.math.exp' call
        var x_1 = -dt * 7.0;
        tmp_5.vd_1 = tmp_6 * Math.exp(x_1);
      } else {
        var tmp_7 = this;
        var tmp_8 = this.vd_1;
        var tmp_9 = -v * 0.55 - this.vd_1;
        // Inline function 'kotlin.math.min' call
        var b_3 = dt * 2.2;
        tmp_7.vd_1 = tmp_8 + tmp_9 * Math.min(1.0, b_3);
      }
      this.ud_1 = this.ud_1 + this.vd_1 * dt;
      var tmp_10;
      if (hang > 0) {
        // Inline function 'kotlin.math.abs' call
        var x_2 = this.ud_1;
        tmp_10 = Math.abs(x_2) > 3.2;
      } else {
        tmp_10 = false;
      }
      if (tmp_10) {
        var tmp_11 = this;
        var tmp_12 = this.ud_1;
        // Inline function 'kotlin.math.round' call
        var x_3 = this.ud_1 / 6.2832;
        tmp_11.ud_1 = tmp_12 - 6.2832 * round(x_3);
      }
    } else if (this.hd_1.equals(Phase_WON_getInstance_0())) {
      var tmp_13 = this;
      var tmp_14 = this.ud_1;
      // Inline function 'kotlin.math.exp' call
      var x_4 = -dt * 8.0;
      tmp_13.ud_1 = tmp_14 * Math.exp(x_4);
    }
    var _iterator__ex2g4s_1 = this.gd_1.f();
    while (_iterator__ex2g4s_1.g()) {
      var r_0 = _iterator__ex2g4s_1.h();
      var i_0 = r_0.ze_1;
      // Inline function 'kotlin.math.min' call
      var b_4 = 1 / 50.0;
      var tmp$ret$14 = Math.min(dt, b_4);
      r_0.jr(tmp$ret$14, ax(this, i_0), ay(this, i_0), this.jd_1, this.kd_1);
    }
    removeAll(this.gd_1, Play$update$lambda);
    if (this.hd_1.equals(Phase_BACK_getInstance()) || this.hd_1.equals(Phase_WAIT_getInstance())) {
      removeAll(this.gd_1, Play$update$lambda_0(this));
      var inductionVariable_1 = 0;
      var last_0 = this.ed_1.of_1.i() - 1 | 0;
      if (inductionVariable_1 <= last_0)
        do {
          var i_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var tmp_15;
          if (this.ed_1.yo(i_1)) {
            var tmp0_3 = this.gd_1;
            var tmp$ret$15;
            $l$block_2: {
              // Inline function 'kotlin.collections.none' call
              var tmp_16;
              if (isInterface(tmp0_3, Collection)) {
                tmp_16 = tmp0_3.p();
              } else {
                tmp_16 = false;
              }
              if (tmp_16) {
                tmp$ret$15 = true;
                break $l$block_2;
              }
              var _iterator__ex2g4s_2 = tmp0_3.f();
              while (_iterator__ex2g4s_2.g()) {
                var element_1 = _iterator__ex2g4s_2.h();
                if (element_1.ze_1 === i_1) {
                  tmp$ret$15 = false;
                  break $l$block_2;
                }
              }
              tmp$ret$15 = true;
            }
            tmp_15 = tmp$ret$15;
          } else {
            tmp_15 = false;
          }
          if (tmp_15) {
            var tmp0_4 = this.gd_1;
            // Inline function 'kotlin.collections.plusAssign' call
            var element_2 = view(this, i_1);
            tmp0_4.n(element_2);
          }
        }
         while (inductionVariable_1 <= last_0);
    }
  };
  protoOf(Play).ah = function () {
    if (!this.bh() || this.hd_1.equals(Phase_BACK_getInstance()))
      return Unit_instance;
    this.hd_1 = Phase_BACK_getInstance();
    this.fe_1 = 1.1;
    this.ee_1 = 0.0;
    this.ge_1 = -1;
    this.pd_1 = this.pd_1 + 1 | 0;
    this.sd_1 = false;
    this.me_1 = -1;
    this.ne_1 = -1;
    this.fd_1.pr(Cue_REWIND_getInstance(), this.ed_1.sq(), this.ed_1.tq());
  };
  protoOf(Play).mg = function () {
    if (!this.bh())
      return Unit_instance;
    this.ah();
    $l$loop: while (true) {
      var tmp;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.de_1.p()) {
        tmp = last(this.de_1) > (this.ae_1 - 12 | 0);
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      this.de_1.j2(this.de_1.i() - 1 | 0);
    }
    var tmp_0 = this;
    var tmp0_elvis_lhs = lastOrNull(this.de_1);
    // Inline function 'kotlin.math.max' call
    var b = (tmp0_elvis_lhs == null ? 1 : tmp0_elvis_lhs) - 14 | 0;
    tmp_0.ge_1 = Math.max(1, b);
  };
  protoOf(Play).zg = function () {
    if (this.hd_1.equals(Phase_BACK_getInstance())) {
      this.hd_1 = Phase_WAIT_getInstance();
      this.nd_1 = 0.0;
    }
  };
  protoOf(Play).lr = function () {
    if (this.hd_1.equals(Phase_WAIT_getInstance())) {
      this.hd_1 = Phase_PLAY_getInstance_0();
      this.ld_1 = 0.0;
      this.ce_1 = 0;
      this.he_1 = null;
    }
  };
  protoOf(Play).rg = function (x, y) {
    this.ie_1 = x;
    this.je_1 = y;
    this.ke_1 = 0.0;
    this.le_1 = false;
  };
  protoOf(Play).ug = function (x, y) {
    var dx = x - this.ie_1;
    var dy = y - this.je_1;
    // Inline function 'kotlin.math.hypot' call
    var d = hypot(dx, dy);
    this.ke_1 = this.ke_1 + d;
    if (this.ke_1 < 0.16 || d < 1.0E-4)
      return Unit_instance;
    var _iterator__ex2g4s = toList_0(this.gd_1).f();
    while (_iterator__ex2g4s.g()) {
      var r = _iterator__ex2g4s.h();
      if (r.jf_1 < 0) {
        var inductionVariable = 0;
        var last = r.bf_1 - 1 | 0;
        if (inductionVariable < last)
          $l$loop: do {
            var k = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            if (cross(this, this.ie_1, this.je_1, x, y, r.cf_1[k], r.df_1[k], r.cf_1[k + 1 | 0], r.df_1[k + 1 | 0])) {
              slice(this, r.ze_1, k);
              this.le_1 = true;
              break $l$loop;
            }
          }
           while (inductionVariable < last);
      }
    }
    this.ie_1 = x;
    this.je_1 = y;
  };
  protoOf(Play).wg = function (x, y) {
    this.ug(x, y);
    if (this.le_1 || this.ke_1 > 0.9)
      return this.le_1;
    var best = 1.15;
    var code = -1;
    var inductionVariable = 0;
    var last = this.ed_1.of_1.i() - 1 | 0;
    if (inductionVariable <= last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = this.ed_1.of_1.o(i);
        if (!this.ed_1.dp(imul(2, i) + 1 | 0))
          continue $l$loop;
        var px = t.oo_1.equals(Kind_PUFF_getInstance()) ? this.jd_1 : ax(this, i);
        var py = t.oo_1.equals(Kind_PUFF_getInstance()) ? this.kd_1 : ay(this, i);
        var tmp0 = px - x;
        // Inline function 'kotlin.math.hypot' call
        var y_0 = py - y;
        var d = hypot(tmp0, y_0);
        if (d < best) {
          best = d;
          code = imul(2, i) + 1 | 0;
        }
      }
       while (inductionVariable <= last);
    if (code < 0) {
      best = 0.5;
      var _iterator__ex2g4s = this.gd_1.f();
      while (_iterator__ex2g4s.g()) {
        var r = _iterator__ex2g4s.h();
        if (r.jf_1 < 0) {
          var inductionVariable_0 = 0;
          var last_0 = r.bf_1 - 1 | 0;
          if (inductionVariable_0 < last_0)
            do {
              var k = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var d_0 = near(this, x, y, r.cf_1[k], r.df_1[k], r.cf_1[k + 1 | 0], r.df_1[k + 1 | 0]);
              if (d_0 < best) {
                best = d_0;
                code = imul(2, r.ze_1);
                this.he_1 = k;
              }
            }
             while (inductionVariable_0 < last_0);
        }
      }
    }
    if (code < 0) {
      var waiting = this.hd_1.equals(Phase_WAIT_getInstance()) && this.ne_1 < 0;
      if (waiting) {
        this.lr();
      }
      return waiting;
    }
    var tmp;
    if ((code & 1) === 0) {
      var tmp_0 = code >> 1;
      var tmp0_elvis_lhs = this.he_1;
      tmp = slice(this, tmp_0, tmp0_elvis_lhs == null ? 6 : tmp0_elvis_lhs);
    } else {
      tmp = act(this, code);
    }
    return tmp;
  };
  protoOf(Play).oe = function (counts) {
    this.jg();
    if (counts)
      this.qd_1 = true;
    this.me_1 = 0;
  };
  protoOf(Play).fh = function (counts, $super) {
    counts = counts === VOID ? true : counts;
    var tmp;
    if ($super === VOID) {
      this.oe(counts);
      tmp = Unit_instance;
    } else {
      tmp = $super.oe.call(this, counts);
    }
    return tmp;
  };
  protoOf(Play).lf = function (code) {
    if ((code & 1) === 0)
      slice(this, code >> 1, 6);
    else
      act(this, code);
  };
  protoOf(Play).oh = function () {
    return this.me_1 >= 0 && this.me_1 < this.cd_1.la_1.i();
  };
  function RopeView(thing, length) {
    this.ze_1 = thing;
    this.af_1 = length;
    this.bf_1 = 13;
    this.cf_1 = new Float32Array(this.bf_1);
    this.df_1 = new Float32Array(this.bf_1);
    this.ef_1 = new Float32Array(this.bf_1);
    this.ff_1 = new Float32Array(this.bf_1);
    this.gf_1 = true;
    this.hf_1 = true;
    this.if_1 = 1.0;
    this.jf_1 = -1;
    this.kf_1 = 0.0;
  }
  protoOf(RopeView).qq = function (ax, ay, bx, by) {
    var inductionVariable = 0;
    var last = this.bf_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = i / (this.bf_1 - 1.0);
        this.cf_1[i] = ax + (bx - ax) * t;
        this.df_1[i] = ay + (by - ay) * t;
        this.ef_1[i] = this.cf_1[i];
        this.ff_1[i] = this.df_1[i];
      }
       while (inductionVariable < last);
  };
  protoOf(RopeView).jr = function (dt, ax, ay, bx, by) {
    var piece = this.af_1 / (this.bf_1 - 1 | 0);
    var g = 26.0 * dt * dt;
    var k = this.jf_1 >= 0 ? 0.994 : 0.982;
    var inductionVariable = 0;
    var last = this.bf_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var vx = (this.cf_1[i] - this.ef_1[i]) * k;
        var vy = (this.df_1[i] - this.ff_1[i]) * k;
        this.ef_1[i] = this.cf_1[i];
        this.ff_1[i] = this.df_1[i];
        var _array__4zh2yp = this.cf_1;
        _array__4zh2yp[i] = _array__4zh2yp[i] + vx;
        var _array__4zh2yp_0 = this.df_1;
        _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + (vy - g);
      }
       while (inductionVariable < last);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 14)
      do {
        var index = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.gf_1) {
          this.cf_1[0] = ax;
          this.df_1[0] = ay;
        }
        if (this.hf_1) {
          this.cf_1[this.bf_1 - 1 | 0] = bx;
          this.df_1[this.bf_1 - 1 | 0] = by;
        }
        var inductionVariable_1 = 0;
        var last_0 = this.bf_1 - 1 | 0;
        if (inductionVariable_1 < last_0)
          $l$loop: do {
            var i_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (i_0 === this.jf_1)
              continue $l$loop;
            var dx = this.cf_1[i_0 + 1 | 0] - this.cf_1[i_0];
            var dy = this.df_1[i_0 + 1 | 0] - this.df_1[i_0];
            // Inline function 'kotlin.math.sqrt' call
            var x = dx * dx + dy * dy;
            var d = Math.sqrt(x) + 1.0E-6;
            var e = (d - piece) / d * 0.5;
            var a = this.gf_1 && i_0 === 0 ? 0.0 : 1.0;
            var b = this.hf_1 && i_0 === (this.bf_1 - 2 | 0) ? 0.0 : 1.0;
            if (a + b > 0) {
              var m = 2 / (a + b);
              var _array__4zh2yp_1 = this.cf_1;
              _array__4zh2yp_1[i_0] = _array__4zh2yp_1[i_0] + dx * e * a * m;
              var _array__4zh2yp_2 = this.df_1;
              _array__4zh2yp_2[i_0] = _array__4zh2yp_2[i_0] + dy * e * a * m;
              var _array__4zh2yp_3 = this.cf_1;
              var _index_0__fvwizt = i_0 + 1 | 0;
              _array__4zh2yp_3[_index_0__fvwizt] = _array__4zh2yp_3[_index_0__fvwizt] - dx * e * b * m;
              var _array__4zh2yp_4 = this.df_1;
              var _index_0__fvwizt_0 = i_0 + 1 | 0;
              _array__4zh2yp_4[_index_0__fvwizt_0] = _array__4zh2yp_4[_index_0__fvwizt_0] - dy * e * b * m;
            }
          }
           while (inductionVariable_1 < last_0);
      }
       while (inductionVariable_0 < 14);
    if (this.gf_1) {
      this.cf_1[0] = ax;
      this.df_1[0] = ay;
    }
    if (this.hf_1) {
      this.cf_1[this.bf_1 - 1 | 0] = bx;
      this.df_1[this.bf_1 - 1 | 0] = by;
    }
    if (this.jf_1 >= 0)
      this.if_1 = this.if_1 - dt * 1.15;
    var tmp = this;
    var tmp_0 = this.kf_1;
    // Inline function 'kotlin.math.exp' call
    var x_0 = -dt * 9.0;
    tmp.kf_1 = tmp_0 * Math.exp(x_0);
  };
  protoOf(RopeView).kr = function (at) {
    this.jf_1 = coerceIn(at, 1, this.bf_1 - 3 | 0);
  };
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    Cue_CUT_instance = new Cue('CUT', 0);
    Cue_CATCH_instance = new Cue('CATCH', 1);
    Cue_ROPE_instance = new Cue('ROPE', 2);
    Cue_BITE_instance = new Cue('BITE', 3);
    Cue_FLOAT_instance = new Cue('FLOAT', 4);
    Cue_POP_instance = new Cue('POP', 5);
    Cue_BOUNCE_instance = new Cue('BOUNCE', 6);
    Cue_HIT_instance = new Cue('HIT', 7);
    Cue_GUST_instance = new Cue('GUST', 8);
    Cue_WARP_instance = new Cue('WARP', 9);
    Cue_RAIL_instance = new Cue('RAIL', 10);
    Cue_NIGHT_instance = new Cue('NIGHT', 11);
    Cue_DAY_instance = new Cue('DAY', 12);
    Cue_DROP_instance = new Cue('DROP', 13);
    Cue_BLOOM_instance = new Cue('BLOOM', 14);
    Cue_THORN_instance = new Cue('THORN', 15);
    Cue_GONE_instance = new Cue('GONE', 16);
    Cue_NEAR_instance = new Cue('NEAR', 17);
    Cue_TAP_instance = new Cue('TAP', 18);
    Cue_REWIND_instance = new Cue('REWIND', 19);
    Cue_STAR_instance = new Cue('STAR', 20);
    Cue_WIN_instance = new Cue('WIN', 21);
  }
  var Cue_CUT_instance;
  var Cue_CATCH_instance;
  var Cue_ROPE_instance;
  var Cue_BITE_instance;
  var Cue_FLOAT_instance;
  var Cue_POP_instance;
  var Cue_BOUNCE_instance;
  var Cue_HIT_instance;
  var Cue_GUST_instance;
  var Cue_WARP_instance;
  var Cue_RAIL_instance;
  var Cue_NIGHT_instance;
  var Cue_DAY_instance;
  var Cue_DROP_instance;
  var Cue_BLOOM_instance;
  var Cue_THORN_instance;
  var Cue_GONE_instance;
  var Cue_NEAR_instance;
  var Cue_TAP_instance;
  var Cue_REWIND_instance;
  var Cue_STAR_instance;
  var Cue_WIN_instance;
  function Cue(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function ease_0($this, u) {
    return u * u * (3 - 2 * u);
  }
  function Companion_18() {
    Companion_instance_18 = this;
    this.rr_1 = 240;
    this.sr_1 = 0.004166666666666667;
    this.tr_1 = 4.5;
    this.ur_1 = 14.0;
    this.vr_1 = 0.42;
    this.wr_1 = 0.74;
    this.xr_1 = 0.74;
    this.yr_1 = 2.3;
    this.zr_1 = 0.7;
    this.as_1 = 0.52;
    this.bs_1 = 0.5212;
    this.cs_1 = 0.16;
    this.ds_1 = 0.2;
    this.es_1 = 0.62;
    this.fs_1 = 18.0;
    this.gs_1 = 5.5;
    this.hs_1 = 1.75;
    this.is_1 = 9.6;
    this.js_1 = 6.2;
    this.ks_1 = 5.5;
    this.ls_1 = 0.3;
    this.ms_1 = 4.5;
    this.ns_1 = 3.4;
    this.os_1 = 0;
    this.ps_1 = 1;
    this.qs_1 = 2;
    this.rs_1 = 3;
    this.ss_1 = 4;
    this.ts_1 = 5;
    this.us_1 = 6;
    this.vs_1 = 7;
    this.ws_1 = 8;
    this.xs_1 = 9;
    this.ys_1 = 10;
    this.zs_1 = 3;
    this.at_1 = 1.0;
    this.bt_1 = 2.0;
    var tmp = this;
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_0 = new Float64Array([0.99998949655, 0.00458331729]);
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_1 = new Float64Array([0.99998949655, -0.00458331729]);
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp_2 = new Float64Array([0.99997187513, 0.00749992969]);
    // Inline function 'kotlin.doubleArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.ct_1 = [tmp_0, tmp_1, tmp_2, new Float64Array([0.99997187513, -0.00749992969])];
  }
  var Companion_instance_18;
  function Companion_getInstance_18() {
    if (Companion_instance_18 == null)
      new Companion_18();
    return Companion_instance_18;
  }
  function World(level) {
    Companion_getInstance_18();
    this.nf_1 = level;
    this.of_1 = this.nf_1.ha_1;
    this.pf_1 = this.of_1.i();
    this.qf_1 = new Float64Array(10 + imul(this.pf_1, 3) | 0);
    this.rf_1 = null;
    this.sf_1 = false;
    this.or();
  }
  protoOf(World).or = function () {
    fill_1(this.qf_1, 0.0);
    this.qf_1[0] = this.nf_1.fa_1;
    this.qf_1[1] = this.nf_1.ga_1;
    this.qf_1[6] = -1.0;
    var inductionVariable = 0;
    var last = this.pf_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        switch (this.of_1.o(i).oo_1.p1_1) {
          case 0:
          case 2:
            this.qf_1[this.cp(i)] = 1.0;
            break;
          case 6:
            this.qf_1[this.cp(i)] = this.of_1.o(i).ro_1;
            this.qf_1[this.cp(i) + 1 | 0] = this.of_1.o(i).so_1;
            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(World).cp = function (i) {
    return 10 + imul(i, 3) | 0;
  };
  protoOf(World).sq = function () {
    return this.qf_1[0];
  };
  protoOf(World).tq = function () {
    return this.qf_1[1];
  };
  protoOf(World).mo = function () {
    return this.qf_1[2];
  };
  protoOf(World).no = function () {
    return this.qf_1[3];
  };
  protoOf(World).uq = function () {
    return numberToInt(this.qf_1[4]);
  };
  protoOf(World).lo = function () {
    return numberToInt(this.qf_1[5]);
  };
  protoOf(World).wo = function () {
    return numberToInt(this.qf_1[6]);
  };
  protoOf(World).bq = function () {
    return this.qf_1[7] > 0.5;
  };
  protoOf(World).qr = function () {
    return numberToInt(this.qf_1[8]);
  };
  protoOf(World).tf = function () {
    return ((this.qr() & 1) + (this.qr() >> 1 & 1) | 0) + (this.qr() >> 2 & 1) | 0;
  };
  protoOf(World).yo = function (i) {
    return this.of_1.o(i).gr() && this.qf_1[this.cp(i)] === 1.0;
  };
  protoOf(World).zo = function (i) {
    return this.qf_1[this.cp(i)] === 0.0;
  };
  protoOf(World).ep = function (t) {
    return t.uo_1 === 0.0 || t.uo_1 === 2.0 === this.bq();
  };
  protoOf(World).ap = function (i) {
    var t = this.of_1.o(i);
    return t.oo_1.equals(Kind_BUG_getInstance()) ? t.po_1 + t.uo_1 * ease_0(this, this.qf_1[this.cp(i) + 1 | 0]) : t.po_1;
  };
  protoOf(World).bp = function (i) {
    var t = this.of_1.o(i);
    return t.oo_1.equals(Kind_BUG_getInstance()) ? t.qo_1 + t.vo_1 * ease_0(this, this.qf_1[this.cp(i) + 1 | 0]) : t.qo_1;
  };
  protoOf(World).dp = function (code) {
    var i = code >> 1;
    if (!(0 <= i ? i < this.pf_1 : false) || !(this.lo() === 0))
      return false;
    var t = this.of_1.o(i);
    var tmp;
    if ((code & 1) === 0) {
      tmp = this.yo(i);
    } else {
      switch (t.oo_1.p1_1) {
        case 3:
          tmp = this.wo() === i;
          break;
        case 7:
          tmp = this.qf_1[this.cp(i)] <= 0.0;
          break;
        case 2:
        case 10:
          tmp = true;
          break;
        default:
          tmp = false;
          break;
      }
    }
    return tmp;
  };
  protoOf(World).xq = function (code) {
    if (!this.dp(code))
      return false;
    var i = code >> 1;
    var t = this.of_1.o(i);
    var _array__4zh2yp = this.qf_1;
    _array__4zh2yp[9] = _array__4zh2yp[9] + 1;
    if ((code & 1) === 0) {
      this.qf_1[this.cp(i)] = 2.0;
      var tmp0_safe_receiver = this.rf_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.pr(Cue_CUT_getInstance(), (this.ap(i) + this.sq()) / 2, (this.bp(i) + this.tq()) / 2, i);
      }
      return true;
    }
    switch (t.oo_1.p1_1) {
      case 3:
        this.qf_1[6] = -1.0;
        var tmp2_safe_receiver = this.rf_1;
        if (tmp2_safe_receiver == null)
          null;
        else {
          tmp2_safe_receiver.pr(Cue_POP_getInstance(), this.sq(), this.tq(), i);
        }

        break;
      case 2:
        this.qf_1[this.cp(i) + 2 | 0] = 1 - this.qf_1[this.cp(i) + 2 | 0];
        var tmp3_safe_receiver = this.rf_1;
        if (tmp3_safe_receiver == null)
          null;
        else {
          tmp3_safe_receiver.pr(Cue_RAIL_getInstance(), this.ap(i), this.bp(i), i);
        }

        break;
      case 10:
        this.qf_1[7] = 1 - this.qf_1[7];
        var tmp4_safe_receiver = this.rf_1;
        if (tmp4_safe_receiver == null)
          null;
        else {
          tmp4_safe_receiver.pr(this.bq() ? Cue_NIGHT_getInstance() : Cue_DAY_getInstance(), t.po_1, t.qo_1, i);
        }

        break;
      case 7:
        this.qf_1[this.cp(i)] = 0.3;
        var dx = this.sq() - t.po_1;
        var dy = this.tq() - t.qo_1;
        var far = dx * t.ro_1 + dy * t.so_1;
        // Inline function 'kotlin.math.abs' call

        var x = dx * t.so_1 - dy * t.ro_1;
        var side = Math.abs(x);
        if (far > 0 && far < 5.5 && side < 0.95 + far * 0.06) {
          var k = 6.2 * (1 - 0.55 * far / 5.5);
          var _array__4zh2yp_0 = this.qf_1;
          _array__4zh2yp_0[2] = _array__4zh2yp_0[2] + t.ro_1 * k;
          var _array__4zh2yp_1 = this.qf_1;
          _array__4zh2yp_1[3] = _array__4zh2yp_1[3] + t.so_1 * k;
        }

        var tmp5_safe_receiver = this.rf_1;
        if (tmp5_safe_receiver == null)
          null;
        else {
          tmp5_safe_receiver.dt(Cue_GUST_getInstance(), t.po_1, t.qo_1, i, t.ro_1, t.so_1);
        }

        break;
      default:
        break;
    }
    return true;
  };
  protoOf(World).yq = function () {
    var s = this.qf_1;
    if (!(s[5] === 0.0))
      return Unit_instance;
    s[4] = s[4] + 1;
    var px = s[0];
    var py = s[1];
    var vx = s[2];
    var vy = s[3];
    var ropes = 0;
    var inductionVariable = 0;
    var last = this.pf_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = this.of_1.o(i);
        var a = 10 + imul(i, 3) | 0;
        switch (t.oo_1.p1_1) {
          case 2:
            var goal = s[a + 2 | 0];
            var u = s[a + 1 | 0];
            if (!(u === goal)) {
              // Inline function 'kotlin.math.sqrt' call
              var x = t.uo_1 * t.uo_1 + t.vo_1 * t.vo_1;
              var d = 3.4 / Math.sqrt(x) * 0.004166666666666667;
              var tmp = a + 1 | 0;
              var tmp_0;
              if (goal > u) {
                // Inline function 'kotlin.comparisons.minOf' call
                var b = u + d;
                tmp_0 = Math.min(goal, b);
              } else {
                // Inline function 'kotlin.comparisons.maxOf' call
                var b_0 = u - d;
                tmp_0 = Math.max(goal, b_0);
              }
              s[tmp] = tmp_0;
            }

            if (s[a] === 1.0) {
              ropes = ropes + 1 | 0;
            }

            break;
          case 0:
            if (s[a] === 1.0) {
              ropes = ropes + 1 | 0;
              if (t.uo_1 > 0) {
                var _index_0__fvwizt = a + 1 | 0;
                s[_index_0__fvwizt] = s[_index_0__fvwizt] + 0.004166666666666667;
                if (s[a + 1 | 0] >= t.uo_1) {
                  s[a] = 2.0;
                  ropes = ropes - 1 | 0;
                  var tmp1_safe_receiver = this.rf_1;
                  if (tmp1_safe_receiver == null)
                    null;
                  else {
                    tmp1_safe_receiver.pr(Cue_BITE_getInstance(), (t.po_1 + px) / 2, (t.qo_1 + py) / 2, i);
                  }
                }
              }
            }

            break;
          case 1:
            if (s[a] === 1.0) {
              ropes = ropes + 1 | 0;
            } else if (s[a] === 0.0) {
              var dx = px - t.po_1;
              var dy = py - t.qo_1;
              if (dx * dx + dy * dy < t.to_1 * t.to_1) {
                s[a] = 1.0;
                ropes = ropes + 1 | 0;
                var tmp2_safe_receiver = this.rf_1;
                if (tmp2_safe_receiver == null)
                  null;
                else {
                  tmp2_safe_receiver.pr(Cue_ROPE_getInstance(), t.po_1, t.qo_1, i);
                }
              }
            }

            break;
          case 6:
            var w = Companion_getInstance_18().ct_1[numberToInt(t.uo_1)];
            var c = s[a];
            var q = s[a + 1 | 0];
            var nc = c * w[0] - q * w[1];
            var ns = c * w[1] + q * w[0];
            var k = 1.5 - 0.5 * (nc * nc + ns * ns);
            s[a] = nc * k;
            s[a + 1 | 0] = ns * k;
            break;
          case 7:
          case 8:
            if (s[a] > 0) {
              s[a] = s[a] - 0.004166666666666667;
            }

            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
    if (s[6] >= 0) {
      vx = vx + (0 - vx) * 2.4 * 0.004166666666666667;
      vy = vy + (1.75 - vy) * 3.2 * 0.004166666666666667;
    } else
      vy = vy - (s[7] > 0.5 ? 5.5 : 18.0) * 0.004166666666666667;
    var drag = 1 - (ropes > 0 ? 0.34 : 0.05) * 0.004166666666666667;
    vx = vx * drag;
    vy = vy * drag;
    px = px + vx * 0.004166666666666667;
    py = py + vy * 0.004166666666666667;
    if (ropes > 0) {
      var inductionVariable_0 = 0;
      var last_0 = ropes > 1 ? 6 : 1;
      if (inductionVariable_0 < last_0)
        do {
          var k_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var inductionVariable_1 = 0;
          var last_1 = this.pf_1;
          if (inductionVariable_1 < last_1)
            $l$loop: do {
              var i_0 = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var a_0 = 10 + imul(i_0, 3) | 0;
              if (!this.of_1.o(i_0).gr() || !(s[a_0] === 1.0))
                continue $l$loop;
              var dx_0 = px - this.ap(i_0);
              var dy_0 = py - this.bp(i_0);
              var l = this.of_1.o(i_0).to_1;
              var q_0 = dx_0 * dx_0 + dy_0 * dy_0;
              if (q_0 > l * l) {
                // Inline function 'kotlin.math.sqrt' call
                var d_0 = Math.sqrt(q_0);
                var nx = dx_0 / d_0;
                var ny = dy_0 / d_0;
                var o = d_0 - l;
                px = px - nx * o;
                py = py - ny * o;
                var vn = vx * nx + vy * ny;
                var pull = this.of_1.o(i_0).oo_1.equals(Kind_BUG_getInstance()) && o > 0.001 ? -o / 0.004166666666666667 * 0.25 : 0.0;
                if (vn > pull) {
                  vx = vx - nx * (vn - pull);
                  vy = vy - ny * (vn - pull);
                }
              }
            }
             while (inductionVariable_1 < last_1);
        }
         while (inductionVariable_0 < last_0);
    }
    var inductionVariable_2 = 0;
    var last_2 = this.pf_1;
    if (inductionVariable_2 < last_2)
      $l$loop_0: do {
        var i_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var t_0 = this.of_1.o(i_1);
        var a_1 = 10 + imul(i_1, 3) | 0;
        switch (t_0.oo_1.p1_1) {
          case 5:
          case 6:
            var ux = t_0.oo_1.equals(Kind_WHEEL_getInstance()) ? s[a_1] : t_0.ro_1;
            var uy = t_0.oo_1.equals(Kind_WHEEL_getInstance()) ? s[a_1 + 1 | 0] : t_0.so_1;
            var dx_1 = px - t_0.po_1;
            var dy_1 = py - t_0.qo_1;
            var k_1 = coerceIn_1(dx_1 * ux + dy_1 * uy, -t_0.to_1, t_0.to_1);
            var ex = dx_1 - ux * k_1;
            var ey = dy_1 - uy * k_1;
            if (ex * ex + ey * ey < 0.5212 * 0.5212) {
              s[5] = 2.0;
              var tmp4_safe_receiver = this.rf_1;
              if (tmp4_safe_receiver == null)
                null;
              else {
                tmp4_safe_receiver.pr(Cue_THORN_getInstance(), px, py, i_1);
              }
            }

            break;
          case 9:
          case 4:
            if (t_0.oo_1.equals(Kind_PLANK_getInstance()) && !this.ep(t_0))
              continue $l$loop_0;
            var shroom = t_0.oo_1.equals(Kind_SHROOM_getInstance());
            var ux_0 = shroom ? t_0.so_1 : t_0.ro_1;
            var uy_0 = shroom ? -t_0.ro_1 : t_0.so_1;
            var half = shroom ? 0.62 : t_0.to_1;
            var r = 0.42 + (shroom ? 0.2 : 0.16);
            var dx_2 = px - t_0.po_1;
            var dy_2 = py - t_0.qo_1;
            var k_2 = coerceIn_1(dx_2 * ux_0 + dy_2 * uy_0, -half, half);
            var ex_0 = dx_2 - ux_0 * k_2;
            var ey_0 = dy_2 - uy_0 * k_2;
            var q_1 = ex_0 * ex_0 + ey_0 * ey_0;
            if (q_1 < r * r && q_1 > 1.0E-9) {
              // Inline function 'kotlin.math.sqrt' call
              var d_1 = Math.sqrt(q_1);
              var nx_0 = ex_0 / d_1;
              var ny_0 = ey_0 / d_1;
              px = px + nx_0 * (r - d_1);
              py = py + ny_0 * (r - d_1);
              var vn_0 = vx * nx_0 + vy * ny_0;
              if (vn_0 < 0) {
                if (shroom && nx_0 * t_0.ro_1 + ny_0 * t_0.so_1 > 0.35) {
                  var tx = vx - vn_0 * nx_0;
                  var ty = vy - vn_0 * ny_0;
                  var b_1 = -vn_0 * 0.92 > 9.6 ? -vn_0 * 0.92 : 9.6;
                  vx = tx * 0.92 + t_0.ro_1 * b_1;
                  vy = ty * 0.92 + t_0.so_1 * b_1;
                  var tmp5_safe_receiver = this.rf_1;
                  if (tmp5_safe_receiver == null)
                    null;
                  else {
                    tmp5_safe_receiver.pr(Cue_BOUNCE_getInstance(), px, py, i_1);
                  }
                } else {
                  var b_2 = vn_0 < -1.2 ? 0.22 : 0.0;
                  vx = vx - nx_0 * vn_0 * (1 + b_2);
                  vy = vy - ny_0 * vn_0 * (1 + b_2);
                  var roll = 1 - 0.55 * 0.004166666666666667;
                  vx = vx * roll;
                  vy = vy * roll;
                  if (vn_0 < -1.6) {
                    var tmp6_safe_receiver = this.rf_1;
                    if (tmp6_safe_receiver == null)
                      null;
                    else {
                      tmp6_safe_receiver.pr(Cue_HIT_getInstance(), px, py, i_1, -vn_0);
                    }
                  }
                }
              }
            }

            break;
          case 3:
            if (s[a_1] === 0.0 && s[6] < 0) {
              var dx_3 = px - t_0.po_1;
              var dy_3 = py - t_0.qo_1;
              if (dx_3 * dx_3 + dy_3 * dy_3 < 0.7 * 0.7) {
                s[a_1] = 1.0;
                s[6] = i_1;
                vx = vx * 0.45;
                vy = vy * 0.45;
                var tmp7_safe_receiver = this.rf_1;
                if (tmp7_safe_receiver == null)
                  null;
                else {
                  tmp7_safe_receiver.pr(Cue_FLOAT_getInstance(), t_0.po_1, t_0.qo_1, i_1);
                }
              }
            }

            break;
          case 8:
            if (s[a_1] <= 0) {
              var dx_4 = px - t_0.po_1;
              var dy_4 = py - t_0.qo_1;
              if (dx_4 * dx_4 + dy_4 * dy_4 < 0.52 * 0.52) {
                var j = numberToInt(t_0.uo_1) === 0 ? i_1 + 1 | 0 : i_1 - 1 | 0;
                var o_0 = this.of_1.o(j);
                // Inline function 'kotlin.math.sqrt' call
                var x_0 = vx * vx + vy * vy;
                var v = Math.sqrt(x_0);
                var w_0 = v > 4.5 ? v : 4.5;
                var tmp8_safe_receiver = this.rf_1;
                if (tmp8_safe_receiver == null)
                  null;
                else {
                  tmp8_safe_receiver.dt(Cue_WARP_getInstance(), t_0.po_1, t_0.qo_1, i_1, o_0.po_1, o_0.qo_1);
                }
                px = o_0.po_1 + o_0.ro_1 * 0.3;
                py = o_0.qo_1 + o_0.so_1 * 0.3;
                vx = o_0.ro_1 * w_0;
                vy = o_0.so_1 * w_0;
                s[a_1] = 0.45;
                s[10 + imul(j, 3) | 0] = 0.45;
                var inductionVariable_3 = 0;
                var last_3 = this.pf_1;
                if (inductionVariable_3 < last_3)
                  do {
                    var m = inductionVariable_3;
                    inductionVariable_3 = inductionVariable_3 + 1 | 0;
                    if (this.of_1.o(m).gr() && s[10 + imul(m, 3) | 0] === 1.0) {
                      s[10 + imul(m, 3) | 0] = 2.0;
                      var tmp9_safe_receiver = this.rf_1;
                      if (tmp9_safe_receiver == null)
                        null;
                      else {
                        tmp9_safe_receiver.pr(Cue_BITE_getInstance(), this.of_1.o(m).po_1, this.of_1.o(m).qo_1, m);
                      }
                    }
                  }
                   while (inductionVariable_3 < last_3);
              }
            }

            break;
          default:
            break;
        }
      }
       while (inductionVariable_2 < last_2);
    s[0] = px;
    s[1] = py;
    s[2] = vx;
    s[3] = vy;
    if (!(s[5] === 0.0))
      return Unit_instance;
    var reach = this.sf_1 ? 2.3 : 0.74;
    var inductionVariable_4 = 0;
    if (inductionVariable_4 <= 2)
      do {
        var k_3 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var b_3 = 1 << k_3;
        var had = numberToInt(s[8]);
        if ((had & b_3) === 0) {
          var dx_5 = px - this.nf_1.ia_1[imul(2, k_3)];
          var dy_5 = py - this.nf_1.ia_1[imul(2, k_3) + 1 | 0];
          if (dx_5 * dx_5 + dy_5 * dy_5 < reach * reach) {
            s[8] = had | b_3;
            var tmp10_safe_receiver = this.rf_1;
            if (tmp10_safe_receiver == null)
              null;
            else {
              tmp10_safe_receiver.pr(Cue_DROP_getInstance(), this.nf_1.ia_1[imul(2, k_3)], this.nf_1.ia_1[imul(2, k_3) + 1 | 0], k_3, this.tf());
            }
          }
        }
      }
       while (inductionVariable_4 <= 2);
    var dx_6 = px - this.nf_1.ja_1;
    var dy_6 = py - this.nf_1.ka_1;
    if (dx_6 * dx_6 + dy_6 * dy_6 < 0.74 * 0.74) {
      s[5] = 1.0;
      var tmp11_safe_receiver = this.rf_1;
      if (tmp11_safe_receiver == null)
        null;
      else {
        tmp11_safe_receiver.pr(Cue_BLOOM_getInstance(), this.nf_1.ja_1, this.nf_1.ka_1, 0, this.tf());
      }
    } else {
      var tmp_1;
      if (py < -1.0 || py > 14.0 + 1.6) {
        tmp_1 = true;
      } else {
        // Inline function 'kotlin.math.abs' call
        var x_1 = px;
        tmp_1 = Math.abs(x_1) > 4.5 + 1.4;
      }
      if (tmp_1) {
        s[5] = 3.0;
        var tmp12_safe_receiver = this.rf_1;
        if (tmp12_safe_receiver == null)
          null;
        else {
          tmp12_safe_receiver.pr(Cue_GONE_getInstance(), px, py);
        }
      }
    }
  };
  protoOf(World).hr = function (o, from) {
    // Inline function 'kotlin.collections.copyInto' call
    var this_0 = this.qf_1;
    var endIndex = this_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = this_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, o, from, 0, endIndex);
  };
  protoOf(World).ir = function (o, from) {
    var tmp2 = this.qf_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = from + this.qf_1.length | 0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = o;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, tmp2, 0, from, endIndex);
  };
  function Cues() {
    var tmp = this;
    var tmp_0 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_1 = Array(48);
    while (tmp_0 < 48) {
      tmp_1[tmp_0] = Cue_TAP_getInstance();
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.re_1 = tmp_1;
    this.se_1 = new Float32Array(48);
    this.te_1 = new Float32Array(48);
    this.ue_1 = new Float32Array(48);
    this.ve_1 = new Float32Array(48);
    this.we_1 = new Int32Array(48);
    this.xe_1 = 0;
  }
  protoOf(Cues).dt = function (k, x, y, id, a, b) {
    if (this.xe_1 < 48) {
      this.re_1[this.xe_1] = k;
      this.se_1[this.xe_1] = x;
      this.te_1[this.xe_1] = y;
      this.we_1[this.xe_1] = id;
      this.ue_1[this.xe_1] = a;
      this.ve_1[this.xe_1] = b;
      this.xe_1 = this.xe_1 + 1 | 0;
    }
  };
  protoOf(Cues).pr = function (k, x, y, id, a, b, $super) {
    id = id === VOID ? 0 : id;
    a = a === VOID ? 0.0 : a;
    b = b === VOID ? 0.0 : b;
    var tmp;
    if ($super === VOID) {
      this.dt(k, x, y, id, a, b);
      tmp = Unit_instance;
    } else {
      tmp = $super.dt.call(this, k, x, y, id, a, b);
    }
    return tmp;
  };
  function Cue_CUT_getInstance() {
    static_init_6();
    return Cue_CUT_instance;
  }
  function Cue_CATCH_getInstance() {
    static_init_6();
    return Cue_CATCH_instance;
  }
  function Cue_ROPE_getInstance() {
    static_init_6();
    return Cue_ROPE_instance;
  }
  function Cue_BITE_getInstance() {
    static_init_6();
    return Cue_BITE_instance;
  }
  function Cue_FLOAT_getInstance() {
    static_init_6();
    return Cue_FLOAT_instance;
  }
  function Cue_POP_getInstance() {
    static_init_6();
    return Cue_POP_instance;
  }
  function Cue_BOUNCE_getInstance() {
    static_init_6();
    return Cue_BOUNCE_instance;
  }
  function Cue_HIT_getInstance() {
    static_init_6();
    return Cue_HIT_instance;
  }
  function Cue_GUST_getInstance() {
    static_init_6();
    return Cue_GUST_instance;
  }
  function Cue_WARP_getInstance() {
    static_init_6();
    return Cue_WARP_instance;
  }
  function Cue_RAIL_getInstance() {
    static_init_6();
    return Cue_RAIL_instance;
  }
  function Cue_NIGHT_getInstance() {
    static_init_6();
    return Cue_NIGHT_instance;
  }
  function Cue_DAY_getInstance() {
    static_init_6();
    return Cue_DAY_instance;
  }
  function Cue_DROP_getInstance() {
    static_init_6();
    return Cue_DROP_instance;
  }
  function Cue_BLOOM_getInstance() {
    static_init_6();
    return Cue_BLOOM_instance;
  }
  function Cue_THORN_getInstance() {
    static_init_6();
    return Cue_THORN_instance;
  }
  function Cue_GONE_getInstance() {
    static_init_6();
    return Cue_GONE_instance;
  }
  function Cue_TAP_getInstance() {
    static_init_6();
    return Cue_TAP_instance;
  }
  function Cue_REWIND_getInstance() {
    static_init_6();
    return Cue_REWIND_instance;
  }
  function Cue_WIN_getInstance() {
    static_init_6();
    return Cue_WIN_instance;
  }
  function get_window() {
    _init_properties_Main_kt__xi25uv();
    return window_0;
  }
  var window_0;
  function get_document() {
    _init_properties_Main_kt__xi25uv();
    return document_0;
  }
  var document_0;
  function set_sharp(_set____db54di) {
    _init_properties_Main_kt__xi25uv();
    sharp = _set____db54di;
  }
  function get_sharp() {
    _init_properties_Main_kt__xi25uv();
    return sharp;
  }
  var sharp;
  function get_soft() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = soft$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('soft', 0, tmp, _get_soft_$ref_aaybzk(), null);
    return tmp0.j1();
  }
  var soft$delegate;
  function Store(box) {
    this.et_1 = box;
  }
  protoOf(Store).ej = function (key) {
    // Inline function 'kotlin.js.unsafeCast' call
    return this.et_1.get(key);
  };
  protoOf(Store).fj = function (key, value) {
    this.et_1.set(key, value);
  };
  protoOf(Store).xk = function () {
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = this.et_1.keys();
    return toList(tmp$ret$0);
  };
  function num(x) {
    _init_properties_Main_kt__xi25uv();
    return numberToDouble(isNumber(x) ? x : THROW_CCE());
  }
  function get_dpr() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = num(get_window().devicePixelRatio);
    // Inline function 'kotlin.comparisons.minOf' call
    var b = get_sharp();
    return Math.min(tmp0, b);
  }
  function Ease() {
    this.ft_1 = 0;
    this.gt_1 = 0.0;
  }
  protoOf(Ease).ht = function (dt, beat) {
    if (get_document().hidden == true || dt > 1) {
      this.ft_1 = 0;
      this.gt_1 = 0.0;
      return Unit_instance;
    }
    this.ft_1 = this.ft_1 + 1 | 0;
    this.gt_1 = this.gt_1 + dt;
    if (this.ft_1 < 90 && this.gt_1 < 3)
      return Unit_instance;
    var slow = this.gt_1 / this.ft_1 - (beat.di() === 30 ? 0.0167 : 0.0);
    var d = get_dpr();
    this.ft_1 = 0;
    this.gt_1 = 0.0;
    var tmp;
    if (d > 1 && slow > 0.021) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = d - 0.5;
      tmp = Math.max(1.0, b);
    } else if (d > 0.5 && slow > 0.034) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = d - 0.25;
      tmp = Math.max(0.5, b_0);
    } else {
      return Unit_instance;
    }
    set_sharp(tmp);
    beat.xi();
    get_window().dispatchEvent(new Event('resize'));
  };
  var Ease_instance;
  function Ease_getInstance() {
    return Ease_instance;
  }
  function main() {
    _init_properties_Main_kt__xi25uv();
    var canvas = get_document().getElementById('scene');
    if (get_soft()) {
      set_sharp(0.5);
    }
    var tmp0_elvis_lhs = canvas.getContext('webgl2', get_soft() ? {alpha: false, antialias: false} : {alpha: false, antialias: true, powerPreference: 'high-performance'});
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var gl = tmp;
    get_window().PORTAL.ready.then(main$lambda(canvas, gl));
  }
  function load(canvas, gl) {
    _init_properties_Main_kt__xi25uv();
    var files = HashMap_init_$Create$();
    var glyphs = new Image();
    // Inline function 'kotlin.collections.map' call
    var this_0 = numberRangeToNumber(0, 5);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var inductionVariable = this_0.w6_1;
    var last = this_0.x6_1;
    if (inductionVariable <= last)
      do {
        var item = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$2 = 'world' + item;
        destination.n(tmp$ret$2);
      }
       while (!(item === last));
    var packs = plus(destination, 'daily');
    var all = (get_MESHES().i() + packs.i() | 0) + 1 | 0;
    var wait = {_v: all};
    var _iterator__ex2g4s = get_MESHES().f();
    while (_iterator__ex2g4s.g()) {
      var m = _iterator__ex2g4s.h();
      load$get(files, wait, all, canvas, gl, glyphs, m, 'mesh/' + m + '.bin');
    }
    var _iterator__ex2g4s_0 = packs.f();
    while (_iterator__ex2g4s_0.g()) {
      var p = _iterator__ex2g4s_0.h();
      load$get(files, wait, all, canvas, gl, glyphs, p, 'levels/' + p + '.bin');
    }
    glyphs.onload = load$lambda(wait, all, canvas, gl, files, glyphs);
    glyphs.src = 'glyphs.png';
  }
  function run_0(canvas, gl, files, glyphs) {
    _init_properties_Main_kt__xi25uv();
    var limit = get_window().PORTAL.own != true && get_window().PORTAL.videos == true;
    var host = new run$host$1();
    var tmp = new Store(get_window().PORTAL.box);
    var tmp_0 = run$lambda(files);
    var g = new Game(tmp, tmp_0, run$lambda_0(files), new WebGpu(gl, glyphs), host, limit);
    if (get_soft())
      g.b9_1.lb_1 = 512;
    g.b9_1.eq();
    get_window().game = api(g, limit);
    run$size(canvas, g);
    g.mf();
    get_window().ui.start();
    g.b9_1.cq();
    get_window().addEventListener('resize', run$lambda_1(canvas, g));
    var finger = {_v: null};
    canvas.addEventListener('pointerdown', run$lambda_2(finger, g, canvas));
    canvas.addEventListener('pointermove', run$lambda_3(finger, g));
    canvas.addEventListener('pointerup', run$lambda_4(finger, g));
    canvas.addEventListener('pointercancel', run$lambda_5(finger, g));
    var last = {_v: 0.0};
    var beat = new Beat();
    get_window().requestAnimationFrame(run$lambda_6(last, beat, g));
  }
  function show(h) {
    _init_properties_Main_kt__xi25uv();
    var o = {};
    o.phase = h.v7_1.o1_1;
    o.world = h.w7_1;
    o.number = h.x7_1;
    o.day = h.y7_1;
    o.coins = h.z7_1;
    o.hint = h.a8_1;
    o.magnet = h.t8_1;
    o.slow = h.u8_1;
    o.pulling = h.v8_1;
    o.slowed = h.w8_1;
    o.limit = h.n8_1;
    o.seeds = h.o8_1;
    o.full = h.p8_1;
    o.out = h.q8_1;
    o.stake = h.r8_1;
    o.tough = h.s8_1;
    o.drops = h.b8_1;
    o.canBack = h.c8_1;
    o.backing = h.d8_1;
    o.waiting = h.e8_1;
    o.guiding = h.f8_1;
    o.coach = h.g8_1.o1_1;
    var tmp0_safe_receiver = h.h8_1;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.o1_1;
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = tmp1_safe_receiver.toLowerCase();
    }
    var tmp2_elvis_lhs = tmp;
    o.offer = tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs;
    o.mark = h.i8_1;
    o.best = h.j8_1;
    o.reward = h.k8_1;
    o.tripled = h.l8_1;
    o.turned = h.m8_1;
    get_window().hud = o;
    get_window().ui.hud(o);
  }
  function now() {
    _init_properties_Main_kt__xi25uv();
    return numberToLong(num(Date.now()) / 1000);
  }
  function aid(k) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = k.toUpperCase();
    return valueOf(tmp$ret$0);
  }
  function gift(g) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [g.zi_1, g.aj_1, g.bj_1, g.cj_1];
  }
  function api(g, limit) {
    _init_properties_Main_kt__xi25uv();
    var o = {};
    var s = g.a9_1;
    o.home = api$lambda(g);
    o.start = api$lambda_0(g);
    o.startDay = api$lambda_1(g);
    o.retry = api$lambda_2(g);
    o.back = api$lambda_3(g);
    o.undo = api$lambda_4(g);
    o.aid = api$lambda_5(g);
    o.buyAid = api$lambda_6(g);
    o.giveAid = api$lambda_7(g);
    o.dismiss = api$lambda_8(g);
    o.triple = api$lambda_9(g);
    o.refuse = api$lambda_10(g);
    o.buySeeds = api$lambda_11(g);
    o.giveSeeds = api$lambda_12(g);
    o.limit = limit;
    o.hearts = api$lambda_13(s);
    o.heartWait = api$lambda_14(s);
    o.atStake = api$lambda_15(limit, s);
    o.giveHeart = api$lambda_16(s, g);
    o.buyHearts = api$lambda_17(s, g);
    o.road = api$lambda_18(s);
    o.roadReady = api$lambda_19(s);
    o.takeRoad = api$lambda_20(s, g);
    o.roadGift = api$lambda_21;
    o.dayOpen = api$lambda_22(limit, s);
    o.openDay = api$lambda_23(s);
    o.buyDay = api$lambda_24(s, g);
    o.wear = api$lambda_25(g);
    o.push = api$lambda_26(g);
    o.auto = api$lambda_27(g);
    o.tell = api$lambda_28(g);
    o.area = api$lambda_29(g);
    o.sharp = api$lambda_30;
    o.soft = get_soft();
    o.still = api$lambda_31(g);
    o.dim = api$lambda_32(g);
    o.deed = api$lambda_33(g);
    o.snap = api$lambda_34(g);
    o.frames = api$lambda_35(g);
    o.at = api$lambda_36(g);
    o.next = api$lambda_37(s);
    o.open = api$lambda_38(s);
    o.mark = api$lambda_39(s);
    o.drops = api$lambda_40(s);
    o.won = api$lambda_41(s);
    o.gold = api$lambda_42(s);
    o.dayMark = api$lambda_43(s);
    o.wins = api$lambda_44(s);
    o.coins = api$lambda_45(s);
    o.flowers = api$lambda_46(s);
    o.flag = api$lambda_47(s);
    o.setFlag = api$lambda_48(s);
    o.seen = api$lambda_49(s);
    o.giftReady = api$lambda_50(s);
    o.giftDay = api$lambda_51(s);
    o.lastGift = api$lambda_52(s);
    o.takeGift = api$lambda_53(s, g);
    o.gifts = api$lambda_54;
    o.streak = api$lambda_55(s);
    o.streakDone = api$lambda_56(s);
    o.lost = api$lambda_57(s);
    o.tickets = api$lambda_58(s);
    o.goal = api$lambda_59;
    o.played = api$lambda_60(s, g);
    o.mend = api$lambda_61(s, g);
    o.pot = api$lambda_62(s);
    o.cord = api$lambda_63(s);
    o.has = api$lambda_64(s);
    o.prices = api$lambda_65;
    o.pick = api$lambda_66(s, g);
    o.export = api$lambda_67(s);
    o.look = api$lambda_68(s);
    o.take = api$lambda_69(s, g);
    o.civil = api$lambda_70;
    o.days = api$lambda_71;
    o.weekday = api$lambda_72;
    o.firstDay = 20787;
    o.aidPrice = 80;
    o.seedsPrice = 300;
    o.heartsPrice = 300;
    o.dayPrice = 200;
    o.mendPrice = 100;
    o.studio = api$lambda_73(g);
    o.look3 = api$lambda_74(g);
    return o;
  }
  function soft$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    return function () {
      try {
        var g = document.createElement('canvas').getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
        var l = g.getExtension('WEBGL_lose_context');
        if (l)
          l.loseContext();
        return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
      } catch (e) {
        return false;
      }
    }();
  }
  function _get_soft_$ref_aaybzk() {
    return constructCallableReference(function () {
      return get_soft();
    }, 0, 0, 1);
  }
  function main$lambda($canvas, $gl) {
    return function () {
      load($canvas, $gl);
      return Unit_instance;
    };
  }
  function load$get$lambda$lambda($key, $url, $tries, $files, $wait, $all, $canvas, $gl, $glyphs) {
    return function () {
      load$get($files, $wait, $all, $canvas, $gl, $glyphs, $key, $url, $tries + 1 | 0);
      return Unit_instance;
    };
  }
  function load$get$lambda($tries, $key, $url, $files, $wait, $all, $canvas, $gl, $glyphs) {
    return function (_unused_var__etf5q3) {
      get_window().setTimeout(load$get$lambda$lambda($key, $url, $tries, $files, $wait, $all, $canvas, $gl, $glyphs), imul(400, $tries + 1 | 0));
      return Unit_instance;
    };
  }
  function load$get$lambda_0($url) {
    return function (r) {
      var tmp;
      if (r.ok != true) {
        throw IllegalStateException_init_$Create$_0($url);
      }
      return r.arrayBuffer();
    };
  }
  function load$get$lambda_1($files, $key, $wait, $all, $canvas, $gl, $glyphs) {
    return function (b) {
      var tmp0 = $files;
      var tmp2 = $key;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.a3(tmp2, value);
      load$ready($wait, $all, $canvas, $gl, $files, $glyphs);
      return Unit_instance;
    };
  }
  function load$ready(wait, all, $canvas, $gl, files, glyphs) {
    wait._v = wait._v - 1 | 0;
    get_window().ui.progress((all - wait._v | 0) / all);
    if (wait._v === 0) {
      run_0($canvas, $gl, files, glyphs);
    }
  }
  function load$get(files, wait, all, $canvas, $gl, glyphs, key, url, tries) {
    tries = tries === VOID ? 0 : tries;
    var again = load$get$lambda(tries, key, url, files, wait, all, $canvas, $gl, glyphs);
    get_window().fetch(url).then(load$get$lambda_0(url)).then(load$get$lambda_1(files, key, wait, all, $canvas, $gl, glyphs), tries < 5 ? again : null);
  }
  function load$lambda($wait, $all, $canvas, $gl, $files, $glyphs) {
    return function () {
      load$ready($wait, $all, $canvas, $gl, $files, $glyphs);
      return Unit_instance;
    };
  }
  function run$loop$lambda($last, $beat, $g) {
    return function (x) {
      run$loop($last, $beat, $g, x);
      return Unit_instance;
    };
  }
  function run$host$1() {
  }
  protoOf(run$host$1).pg = function () {
    return now();
  };
  protoOf(run$host$1).ph = function (h) {
    return show(h);
  };
  protoOf(run$host$1).ye = function (kind, a, b) {
    get_window().ui.cue(kind.o1_1, a, b);
  };
  function run$lambda($files) {
    return function (n) {
      return getValue($files, substringBefore(substringAfterLast(n, _Char___init__impl__6a9atx(47)), _Char___init__impl__6a9atx(46)));
    };
  }
  function run$lambda_0($files) {
    return function (it) {
      return getValue($files, it);
    };
  }
  function run$size($canvas, g) {
    var d = get_dpr();
    var w = numberToInt(num(get_window().innerWidth) * d);
    var h = numberToInt(num(get_window().innerHeight) * d);
    if ($canvas.width != w)
      $canvas.width = w;
    if ($canvas.height != h)
      $canvas.height = h;
    g.b9_1.hq(w, h);
    get_window().ui.place();
  }
  function run$lambda_1($canvas, $g) {
    return function (_unused_var__etf5q3) {
      run$size($canvas, $g);
      return Unit_instance;
    };
  }
  function run$px(e) {
    return num(e.clientX) * get_dpr();
  }
  function run$py(e) {
    return num(e.clientY) * get_dpr();
  }
  function run$held() {
    return get_window().PORTAL.held == true;
  }
  function run$lambda_2($finger, $g, $canvas) {
    return function (e) {
      var tmp;
      if (e.button == 0 && !run$held()) {
        if ($finger._v != null) {
          $g.vg(run$px(e), run$py(e));
        }
        $finger._v = e.pointerId;
        try {
          $canvas.setPointerCapture(e.pointerId);
        } catch ($p) {
          if ($p instanceof Error) {
            var x = $p;
          } else {
            throw $p;
          }
        }
        $g.rg(run$px(e), run$py(e));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_3($finger, $g) {
    return function (e) {
      var tmp;
      if (e.pointerId == $finger._v) {
        // Inline function 'kotlin.js.unsafeCast' call
        var l = e.getCoalescedEvents != undefined ? e.getCoalescedEvents() : [];
        var inductionVariable = 0;
        var last = l.length;
        while (inductionVariable < last) {
          var c = l[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          $g.ug(run$px(c), run$py(c));
        }
        $g.ug(run$px(e), run$py(e));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_4($finger, $g) {
    return function (e) {
      var tmp;
      if (e.pointerId == $finger._v) {
        $finger._v = null;
        $g.vg(run$px(e), run$py(e));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_5($finger, $g) {
    return function (e) {
      var tmp;
      if (e.pointerId == $finger._v) {
        $finger._v = null;
        $g.xg();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$loop(last, beat, g, t) {
    get_window().requestAnimationFrame(run$loop$lambda(last, beat, g));
    if (run$held() || get_window().frozen == true) {
      last._v = 0.0;
      return Unit_instance;
    }
    if (get_soft()) {
      if (t - last._v < 80)
        return Unit_instance;
    } else if (!beat.si(numberToLong(t * 1000000.0)))
      return Unit_instance;
    var dt = last._v === 0.0 ? 1 / 60.0 : (t - last._v) / 1000;
    last._v = t;
    if (!get_soft()) {
      Ease_instance.ht(dt, beat);
    }
    g.b9_1.jq(dt);
  }
  function run$lambda_6($last, $beat, $g) {
    return function (x) {
      run$loop($last, $beat, $g, x);
      return Unit_instance;
    };
  }
  function api$lambda($g) {
    return function () {
      $g.mf();
      return Unit_instance;
    };
  }
  function api$lambda_0($g) {
    return function (w, n) {
      $g.hg(w, n);
      return Unit_instance;
    };
  }
  function api$lambda_1($g) {
    return function (d) {
      $g.ig(d);
      return Unit_instance;
    };
  }
  function api$lambda_2($g) {
    return function () {
      $g.jg();
      return Unit_instance;
    };
  }
  function api$lambda_3($g) {
    return function (on) {
      $g.yg(on);
      return Unit_instance;
    };
  }
  function api$lambda_4($g) {
    return function () {
      $g.mg();
      return Unit_instance;
    };
  }
  function api$lambda_5($g) {
    return function (k) {
      $g.gh(aid(k));
      return Unit_instance;
    };
  }
  function api$lambda_6($g) {
    return function (k) {
      $g.jh(aid(k));
      return Unit_instance;
    };
  }
  function api$lambda_7($g) {
    return function (k) {
      $g.kh(aid(k));
      return Unit_instance;
    };
  }
  function api$lambda_8($g) {
    return function () {
      $g.lh();
      return Unit_instance;
    };
  }
  function api$lambda_9($g) {
    return function () {
      $g.nh();
      return Unit_instance;
    };
  }
  function api$lambda_10($g) {
    return function () {
      $g.og();
      return Unit_instance;
    };
  }
  function api$lambda_11($g) {
    return function () {
      $g.ng();
      return Unit_instance;
    };
  }
  function api$lambda_12($g) {
    return function () {
      $g.lg();
      return Unit_instance;
    };
  }
  function api$lambda_13($s) {
    return function () {
      return $s.jj(now());
    };
  }
  function api$lambda_14($s) {
    return function () {
      return $s.gj(now());
    };
  }
  function api$lambda_15($limit, $s) {
    return function (w, n) {
      return $limit && $s.z9(w, n);
    };
  }
  function api$lambda_16($s, $g) {
    return function () {
      $s.kj(now(), 1);
      $g.pe();
      return Unit_instance;
    };
  }
  function api$lambda_17($s, $g) {
    return function () {
      var tmp;
      if ($s.vf() >= 300) {
        var _receiver__tnumb7 = $s;
        _receiver__tnumb7.wf(_receiver__tnumb7.vf() - 300 | 0);
        $s.kj(now(), 5);
        $g.pe();
        tmp = true;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function api$lambda_18($s) {
    return function () {
      return $s.lj();
    };
  }
  function api$lambda_19($s) {
    return function () {
      return $s.mj();
    };
  }
  function api$lambda_20($s, $g) {
    return function () {
      $s.nj();
      $g.pe();
      return Unit_instance;
    };
  }
  function api$lambda_21(n) {
    _init_properties_Main_kt__xi25uv();
    return gift(roadGift(n));
  }
  function api$lambda_22($limit, $s) {
    return function (d, t) {
      return !$limit || $s.bk(d, t);
    };
  }
  function api$lambda_23($s) {
    return function (d) {
      $s.ck(d);
      return Unit_instance;
    };
  }
  function api$lambda_24($s, $g) {
    return function (d) {
      var tmp;
      if ($s.vf() >= 200) {
        var _receiver__tnumb7 = $s;
        _receiver__tnumb7.wf(_receiver__tnumb7.vf() - 200 | 0);
        $s.ck(d);
        $g.pe();
        tmp = true;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function api$lambda_25($g) {
    return function () {
      $g.zf();
      $g.pe();
      return Unit_instance;
    };
  }
  function api$lambda_26($g) {
    return function () {
      $g.pe();
      return Unit_instance;
    };
  }
  function api$lambda_27($g) {
    return function (on) {
      $g.r9_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_28($g) {
    return function () {
      $g.qh();
      return Unit_instance;
    };
  }
  function api$lambda_29($g) {
    return function (l, t, r, b) {
      var d = get_dpr();
      $g.b9_1.dq(l * d, t * d, r * d, b * d);
      return Unit_instance;
    };
  }
  function api$lambda_30() {
    _init_properties_Main_kt__xi25uv();
    return get_dpr();
  }
  function api$lambda_31($g) {
    return function (on) {
      $g.b9_1.xa_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_32($g) {
    return function (v) {
      $g.b9_1.ya_1 = v;
      return Unit_instance;
    };
  }
  function api$lambda_33($g) {
    return function (i) {
      $g.mh(i);
      return Unit_instance;
    };
  }
  function api$lambda_34($g) {
    return function () {
      $g.b9_1.cq();
      return Unit_instance;
    };
  }
  function api$lambda_35($g) {
    return function (n, dt) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          $g.b9_1.jq(dt);
        }
         while (inductionVariable < n);
      return Unit_instance;
    };
  }
  function api$lambda_36($g) {
    return function (x, y) {
      var r = $g.b9_1.iq(x, y);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [r[0] / get_dpr(), r[1] / get_dpr()];
    };
  }
  function api$lambda_37($s) {
    return function () {
      var tmp0_safe_receiver = $s.eg();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [tmp0_safe_receiver.o7_1, tmp0_safe_receiver.p7_1];
      }
      return tmp;
    };
  }
  function api$lambda_38($s) {
    return function (w, n) {
      return $s.rj(w, n);
    };
  }
  function api$lambda_39($s) {
    return function (w, n) {
      return $s.aa(w, n);
    };
  }
  function api$lambda_40($s) {
    return function (w) {
      return $s.pj(w);
    };
  }
  function api$lambda_41($s) {
    return function (w) {
      return $s.oj(w);
    };
  }
  function api$lambda_42($s) {
    return function (w) {
      return $s.qj(w);
    };
  }
  function api$lambda_43($s) {
    return function (d) {
      return $s.ba(d);
    };
  }
  function api$lambda_44($s) {
    return function () {
      return $s.wj();
    };
  }
  function api$lambda_45($s) {
    return function () {
      return $s.vf();
    };
  }
  function api$lambda_46($s) {
    return function () {
      return $s.fg();
    };
  }
  function api$lambda_47($s) {
    return function (k, d) {
      return $s.hk(k, d);
    };
  }
  function api$lambda_48($s) {
    return function (k, x) {
      $s.ik(k, false, x);
      return Unit_instance;
    };
  }
  function api$lambda_49($s) {
    return function (k) {
      return $s.jk(k);
    };
  }
  function api$lambda_50($s) {
    return function (d) {
      return $s.mk(d);
    };
  }
  function api$lambda_51($s) {
    return function () {
      return $s.kk();
    };
  }
  function api$lambda_52($s) {
    return function () {
      return $s.lk();
    };
  }
  function api$lambda_53($s, $g) {
    return function (d) {
      $s.ok(d);
      $g.pe();
      return Unit_instance;
    };
  }
  function api$lambda_54() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_GIFTS();
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = gift(item);
      destination.n(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    return copyToArray(destination);
  }
  function api$lambda_55($s) {
    return function (d) {
      return $s.sk(d);
    };
  }
  function api$lambda_56($s) {
    return function (d) {
      return $s.rk(d);
    };
  }
  function api$lambda_57($s) {
    return function (d) {
      return $s.tk(d);
    };
  }
  function api$lambda_58($s) {
    return function () {
      return $s.pk();
    };
  }
  function api$lambda_59(n) {
    _init_properties_Main_kt__xi25uv();
    var k = nextMilestone(n);
    var p = ensureNotNull(milestone(k));
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [k, gift(p)];
  }
  function api$lambda_60($s, $g) {
    return function (d) {
      var tmp0_safe_receiver = $s.uk(d);
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        $g.pe();
        var tmp0_safe_receiver_0 = tmp0_safe_receiver.dl_1;
        var tmp_0;
        if (tmp0_safe_receiver_0 == null) {
          tmp_0 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_0 = gift(tmp0_safe_receiver_0);
        }
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [tmp0_safe_receiver.al_1, tmp_0];
      }
      return tmp;
    };
  }
  function api$lambda_61($s, $g) {
    return function (d) {
      var tmp;
      if ($s.vf() >= 100 && $s.tk(d) > 0) {
        var _receiver__tnumb7 = $s;
        _receiver__tnumb7.wf(_receiver__tnumb7.vf() - 100 | 0);
        $s.vk(d);
        $g.pe();
        tmp = true;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function api$lambda_62($s) {
    return function () {
      return $s.ag();
    };
  }
  function api$lambda_63($s) {
    return function () {
      return $s.bg();
    };
  }
  function api$lambda_64($s) {
    return function (k, i) {
      return $s.fk(k, i);
    };
  }
  function api$lambda_65(k) {
    _init_properties_Main_kt__xi25uv();
    return k === 'pot' ? get_POT_PRICES() : get_CORD_PRICES();
  }
  function api$lambda_66($s, $g) {
    return function (k, i) {
      var price = (k === 'pot' ? get_POT_PRICES() : get_CORD_PRICES())[i];
      var tmp;
      if ($s.fk(k, i) || $s.vf() >= price) {
        if (!$s.fk(k, i)) {
          var _receiver__tnumb7 = $s;
          _receiver__tnumb7.wf(_receiver__tnumb7.vf() - price | 0);
          $s.gk(k, i);
        }
        if (k === 'pot') {
          $s.dk(i);
        } else {
          $s.ek(i);
        }
        $g.zf();
        $g.pe();
        tmp = true;
      } else {
        tmp = false;
      }
      return tmp;
    };
  }
  function api$lambda_67($s) {
    return function () {
      return $s.wk();
    };
  }
  function api$lambda_68($s) {
    return function (t) {
      var tmp0_elvis_lhs = $s.yk(t);
      return tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs;
    };
  }
  function api$lambda_69($s, $g) {
    return function (t) {
      // Inline function 'kotlin.also' call
      var this_0 = $s.zk(t);
      $g.zf();
      $g.mf();
      return this_0;
    };
  }
  function api$lambda_70(d) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.let' call
    var it = Companion_instance_12.xj(d);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return [it.yj_1, it.zj_1, it.ak_1];
  }
  function api$lambda_71(y, m) {
    _init_properties_Main_kt__xi25uv();
    return Companion_instance_12.fl(y, m);
  }
  function api$lambda_72(d) {
    _init_properties_Main_kt__xi25uv();
    return Companion_instance_12.gl(d);
  }
  function api$lambda$lambda($k) {
    return function (_this__u8e3s4) {
      _this__u8e3s4.oq(0, $k, false);
      return Unit_instance;
    };
  }
  function api$lambda$lambda_0($k) {
    return function (_this__u8e3s4) {
      _this__u8e3s4.oq($k, -1, false);
      return Unit_instance;
    };
  }
  function api$lambda$lambda_1(_this__u8e3s4) {
    _init_properties_Main_kt__xi25uv();
    _this__u8e3s4.oq(0, -1, true);
    return Unit_instance;
  }
  function api$lambda$lambda_2($k) {
    return function (_this__u8e3s4) {
      _this__u8e3s4.pq($k === 0 ? 0.0 : -0.55, $k === 0 ? 0.0 : 2.2, $k === 0 ? 0.0 : 0.16, $k === 2);
      return Unit_instance;
    };
  }
  function api$lambda$lambda_3($k) {
    return function (_this__u8e3s4) {
      _this__u8e3s4.rq($k);
      return Unit_instance;
    };
  }
  function api$lambda$lambda_4($what) {
    return function (_this__u8e3s4) {
      _this__u8e3s4.mq($what, 0.0, 0.0, 0.0, 0.0, 1.0);
      return Unit_instance;
    };
  }
  function api$lambda_73($g) {
    return function (what, k, paper) {
      $g.b9_1.zc_1 = paper;
      var tmp = $g.b9_1;
      var tmp_0;
      switch (what) {
        case 'bloom':
          tmp_0 = api$lambda$lambda(k);
          break;
        case 'pot':
          tmp_0 = api$lambda$lambda_0(k);
          break;
        case 'sleep':
          tmp_0 = api$lambda$lambda_1;
          break;
        case 'none':
          tmp_0 = null;
          break;
        case 'hero':
          tmp_0 = api$lambda$lambda_2(k);
          break;
        case 'exhibit':
          tmp_0 = api$lambda$lambda_3(k);
          break;
        default:
          tmp_0 = api$lambda$lambda_4(what);
          break;
      }
      tmp.yc_1 = tmp_0;
      return Unit_instance;
    };
  }
  function api$lambda_74($g) {
    return function (l, b, r, t) {
      $g.b9_1.ad(l, b, r, t);
      $g.b9_1.cq();
      return Unit_instance;
    };
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    if (!properties_initialized_Main_kt_gqj46d) {
      properties_initialized_Main_kt_gqj46d = true;
      window_0 = window;
      document_0 = document;
      sharp = 2.0;
      soft$delegate = lazy(soft$delegate$lambda);
    }
  }
  function mainWrapper() {
    main();
  }
  function Mesh(vao, buffers) {
    this.it_1 = vao;
    this.jt_1 = buffers;
  }
  function compile($this, type, src) {
    var s = $this.kt_1.createShader(type);
    $this.kt_1.shaderSource(s, src);
    $this.kt_1.compileShader(s);
    if (!$this.kt_1.getShaderParameter(s, $this.kt_1.COMPILE_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'shader: ' + $this.kt_1.getShaderInfoLog(s);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return s;
  }
  function slots($this) {
    var inductionVariable = 4;
    if (inductionVariable <= 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.kt_1.enableVertexAttribArray(i);
        $this.kt_1.vertexAttribDivisor(i, 1);
      }
       while (inductionVariable <= 7);
  }
  function point($this, o) {
    $this.kt_1.bindBuffer($this.kt_1.ARRAY_BUFFER, $this.pt_1);
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.kt_1.vertexAttribPointer(4 + i | 0, 4, $this.kt_1.FLOAT, false, 64, o + imul(16, i) | 0);
      }
       while (inductionVariable <= 3);
  }
  function switch_0($this, what, on) {
    if (on)
      $this.kt_1.enable(what);
    else
      $this.kt_1.disable(what);
  }
  function WebGpu$picture$lambda(this$0, $name, $im) {
    return function () {
      var tmp;
      if (this$0.xt_1 === $name) {
        if (this$0.wt_1 == null)
          this$0.wt_1 = this$0.kt_1.createTexture();
        this$0.kt_1.activeTexture(this$0.kt_1.TEXTURE2);
        this$0.kt_1.bindTexture(this$0.kt_1.TEXTURE_2D, this$0.wt_1);
        this$0.kt_1.texImage2D(this$0.kt_1.TEXTURE_2D, 0, this$0.kt_1.RGB, this$0.kt_1.RGB, this$0.kt_1.UNSIGNED_BYTE, $im);
        this$0.kt_1.generateMipmap(this$0.kt_1.TEXTURE_2D);
        this$0.kt_1.texParameteri(this$0.kt_1.TEXTURE_2D, this$0.kt_1.TEXTURE_MIN_FILTER, this$0.kt_1.LINEAR_MIPMAP_LINEAR);
        this$0.kt_1.texParameteri(this$0.kt_1.TEXTURE_2D, this$0.kt_1.TEXTURE_MAG_FILTER, this$0.kt_1.LINEAR);
        this$0.kt_1.texParameteri(this$0.kt_1.TEXTURE_2D, this$0.kt_1.TEXTURE_WRAP_S, this$0.kt_1.CLAMP_TO_EDGE);
        this$0.kt_1.texParameteri(this$0.kt_1.TEXTURE_2D, this$0.kt_1.TEXTURE_WRAP_T, this$0.kt_1.CLAMP_TO_EDGE);
        this$0.kt_1.activeTexture(this$0.kt_1.TEXTURE0);
        this$0.yt_1 = true;
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function WebGpu(gl, glyphs) {
    this.kt_1 = gl;
    this.lt_1 = glyphs;
    this.mt_1 = ArrayList_init_$Create$();
    this.nt_1 = ArrayList_init_$Create$();
    this.ot_1 = ArrayList_init_$Create$();
    this.pt_1 = this.kt_1.createBuffer();
    this.qt_1 = 0;
    this.rt_1 = 1.0;
    this.st_1 = null;
    this.tt_1 = null;
    this.ut_1 = 0;
    this.vt_1 = this.kt_1.createTexture();
    this.kt_1.bindTexture(this.kt_1.TEXTURE_2D, this.vt_1);
    this.kt_1.pixelStorei(this.kt_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    this.kt_1.texImage2D(this.kt_1.TEXTURE_2D, 0, this.kt_1.RGBA, this.kt_1.RGBA, this.kt_1.UNSIGNED_BYTE, this.lt_1);
    this.kt_1.pixelStorei(this.kt_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    this.kt_1.generateMipmap(this.kt_1.TEXTURE_2D);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_MIN_FILTER, this.kt_1.LINEAR_MIPMAP_LINEAR);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_MAG_FILTER, this.kt_1.LINEAR);
    this.wt_1 = null;
    this.xt_1 = '';
    this.yt_1 = false;
  }
  protoOf(WebGpu).qn = function (vs, fs) {
    var p = this.kt_1.createProgram();
    this.kt_1.attachShader(p, compile(this, this.kt_1.VERTEX_SHADER, vs));
    this.kt_1.attachShader(p, compile(this, this.kt_1.FRAGMENT_SHADER, fs));
    this.kt_1.linkProgram(p);
    if (!this.kt_1.getProgramParameter(p, this.kt_1.LINK_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'link: ' + this.kt_1.getProgramInfoLog(p);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.mt_1.n(p);
    return this.mt_1.i() - 1 | 0;
  };
  protoOf(WebGpu).sn = function (program) {
    this.kt_1.useProgram(this.mt_1.o(program));
  };
  protoOf(WebGpu).tn = function (program, name) {
    var tmp0_elvis_lhs = this.kt_1.getUniformLocation(this.mt_1.o(program), name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var u = tmp;
    this.nt_1.n(u);
    return this.nt_1.i() - 1 | 0;
  };
  protoOf(WebGpu).qp = function (u, m) {
    if (u >= 0) {
      this.kt_1.uniformMatrix4fv(this.nt_1.o(u), false, m);
    }
  };
  protoOf(WebGpu).wp = function (u, x) {
    if (u >= 0) {
      this.kt_1.uniform1f(this.nt_1.o(u), x);
    }
  };
  protoOf(WebGpu).yp = function (u, x, y, z) {
    if (u >= 0) {
      this.kt_1.uniform3f(this.nt_1.o(u), x, y, z);
    }
  };
  protoOf(WebGpu).vp = function (u, x, y, z, w) {
    if (u >= 0) {
      this.kt_1.uniform4f(this.nt_1.o(u), x, y, z, w);
    }
  };
  protoOf(WebGpu).xp = function (u, unit) {
    if (u >= 0) {
      this.kt_1.uniform1i(this.nt_1.o(u), unit);
    }
  };
  protoOf(WebGpu).zn = function (data, vertexAt, vertexBytes, indexAt, indexBytes) {
    var v = this.kt_1.createVertexArray();
    this.kt_1.bindVertexArray(v);
    var a = this.kt_1.createBuffer();
    var b = this.kt_1.createBuffer();
    var d = data;
    this.kt_1.bindBuffer(this.kt_1.ARRAY_BUFFER, a);
    this.kt_1.bufferData(this.kt_1.ARRAY_BUFFER, d.subarray(vertexAt, vertexAt + vertexBytes | 0), this.kt_1.STATIC_DRAW);
    this.kt_1.bindBuffer(this.kt_1.ELEMENT_ARRAY_BUFFER, b);
    this.kt_1.bufferData(this.kt_1.ELEMENT_ARRAY_BUFFER, d.subarray(indexAt, indexAt + indexBytes | 0), this.kt_1.STATIC_DRAW);
    this.kt_1.enableVertexAttribArray(0);
    this.kt_1.vertexAttribPointer(0, 3, this.kt_1.FLOAT, false, 24, 0);
    this.kt_1.enableVertexAttribArray(1);
    this.kt_1.vertexAttribPointer(1, 4, this.kt_1.BYTE, true, 24, 12);
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.kt_1.enableVertexAttribArray(2 + i | 0);
        this.kt_1.vertexAttribPointer(2 + i | 0, 4, this.kt_1.UNSIGNED_BYTE, true, 24, 16 + imul(4, i) | 0);
      }
       while (inductionVariable <= 1);
    slots(this);
    point(this, 0);
    this.kt_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [a, b];
    this.ot_1.n(new Mesh(v, tmp$ret$0));
    return this.ot_1.i() - 1 | 0;
  };
  protoOf(WebGpu).fq = function () {
    var v = this.kt_1.createVertexArray();
    this.kt_1.bindVertexArray(v);
    var a = this.kt_1.createBuffer();
    this.kt_1.bindBuffer(this.kt_1.ARRAY_BUFFER, a);
    var tmp = this.kt_1.ARRAY_BUFFER;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([-1.0, -1.0, 1.0, -1.0, -1.0, 1.0, 1.0, 1.0]);
    this.kt_1.bufferData(tmp, tmp$ret$0, this.kt_1.STATIC_DRAW);
    this.kt_1.enableVertexAttribArray(0);
    this.kt_1.vertexAttribPointer(0, 2, this.kt_1.FLOAT, false, 0, 0);
    slots(this);
    point(this, 0);
    this.kt_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = [a];
    this.ot_1.n(new Mesh(v, tmp$ret$1));
    return this.ot_1.i() - 1 | 0;
  };
  protoOf(WebGpu).np = function (data, floats) {
    this.kt_1.bindBuffer(this.kt_1.ARRAY_BUFFER, this.pt_1);
    if (imul(floats, 4) > this.qt_1)
      this.qt_1 = imul(floats, 6);
    this.kt_1.bufferData(this.kt_1.ARRAY_BUFFER, this.qt_1, this.kt_1.STREAM_DRAW);
    if (floats > 0) {
      this.kt_1.bufferSubData(this.kt_1.ARRAY_BUFFER, 0, data, 0, floats);
    }
  };
  protoOf(WebGpu).rp = function (mesh, indices, byteOffset, count) {
    this.kt_1.bindVertexArray(ensureNotNull(this.ot_1.o(mesh)).it_1);
    point(this, byteOffset);
    this.kt_1.drawElementsInstanced(this.kt_1.TRIANGLES, indices, this.kt_1.UNSIGNED_SHORT, 0, count);
  };
  protoOf(WebGpu).zp = function (mesh, byteOffset, count) {
    this.kt_1.bindVertexArray(ensureNotNull(this.ot_1.o(mesh)).it_1);
    point(this, byteOffset);
    this.kt_1.drawArraysInstanced(this.kt_1.TRIANGLE_STRIP, 0, 4, count);
  };
  protoOf(WebGpu).gq = function (size) {
    this.ut_1 = size;
    this.st_1 = this.kt_1.createTexture();
    this.kt_1.bindTexture(this.kt_1.TEXTURE_2D, this.st_1);
    this.kt_1.texStorage2D(this.kt_1.TEXTURE_2D, 1, this.kt_1.DEPTH_COMPONENT24, size, size);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_MIN_FILTER, this.kt_1.LINEAR);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_MAG_FILTER, this.kt_1.LINEAR);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_WRAP_S, this.kt_1.CLAMP_TO_EDGE);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_WRAP_T, this.kt_1.CLAMP_TO_EDGE);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_COMPARE_MODE, this.kt_1.COMPARE_REF_TO_TEXTURE);
    this.kt_1.texParameteri(this.kt_1.TEXTURE_2D, this.kt_1.TEXTURE_COMPARE_FUNC, this.kt_1.LEQUAL);
    this.tt_1 = this.kt_1.createFramebuffer();
    this.kt_1.bindFramebuffer(this.kt_1.FRAMEBUFFER, this.tt_1);
    this.kt_1.framebufferTexture2D(this.kt_1.FRAMEBUFFER, this.kt_1.DEPTH_ATTACHMENT, this.kt_1.TEXTURE_2D, this.st_1, 0);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [this.kt_1.NONE];
    this.kt_1.drawBuffers(tmp$ret$0);
    this.kt_1.readBuffer(this.kt_1.NONE);
    this.kt_1.bindFramebuffer(this.kt_1.FRAMEBUFFER, null);
  };
  protoOf(WebGpu).op = function () {
    this.kt_1.activeTexture(this.kt_1.TEXTURE0);
    this.kt_1.bindTexture(this.kt_1.TEXTURE_2D, null);
    this.kt_1.bindFramebuffer(this.kt_1.FRAMEBUFFER, this.tt_1);
    this.kt_1.viewport(0, 0, this.ut_1, this.ut_1);
    this.kt_1.depthMask(true);
    this.kt_1.clear(this.kt_1.DEPTH_BUFFER_BIT);
  };
  protoOf(WebGpu).sp = function (width, height, r, g, b) {
    this.kt_1.bindFramebuffer(this.kt_1.FRAMEBUFFER, null);
    this.kt_1.viewport(0, 0, width, height);
    this.kt_1.depthMask(true);
    if (this.rt_1 < 1.0)
      this.kt_1.clearColor(0.0, 0.0, 0.0, 0.0);
    else
      this.kt_1.clearColor(r, g, b, 1.0);
    this.kt_1.clear(16640);
  };
  protoOf(WebGpu).pp = function (depthTest, depthWrite, blend, cull) {
    switch_0(this, this.kt_1.DEPTH_TEST, depthTest);
    this.kt_1.depthMask(depthWrite);
    switch_0(this, this.kt_1.BLEND, !blend.equals(Blend_NONE_getInstance()));
    this.kt_1.blendFuncSeparate(blend.equals(Blend_PREMULTIPLIED_getInstance()) ? this.kt_1.ONE : this.kt_1.SRC_ALPHA, this.kt_1.ONE_MINUS_SRC_ALPHA, this.kt_1.ONE, this.kt_1.ONE_MINUS_SRC_ALPHA);
    switch_0(this, this.kt_1.CULL_FACE, !cull.equals(Cull_NONE_getInstance()));
    this.kt_1.cullFace(cull.equals(Cull_FRONT_getInstance()) ? this.kt_1.FRONT : this.kt_1.BACK);
  };
  protoOf(WebGpu).tp = function () {
    this.kt_1.activeTexture(this.kt_1.TEXTURE0);
    this.kt_1.bindTexture(this.kt_1.TEXTURE_2D, this.st_1);
  };
  protoOf(WebGpu).aq = function () {
    this.kt_1.activeTexture(this.kt_1.TEXTURE0);
    this.kt_1.bindTexture(this.kt_1.TEXTURE_2D, this.vt_1);
  };
  protoOf(WebGpu).ko = function (name) {
    if (this.xt_1 === name && this.yt_1)
      return Unit_instance;
    this.xt_1 = name;
    this.yt_1 = false;
    var im = new Image();
    im.onload = WebGpu$picture$lambda(this, name, im);
    im.src = 'art/' + name + '.webp';
  };
  protoOf(WebGpu).up = function () {
    if (!this.yt_1)
      return false;
    this.kt_1.activeTexture(this.kt_1.TEXTURE2);
    this.kt_1.bindTexture(this.kt_1.TEXTURE_2D, this.wt_1);
    this.kt_1.activeTexture(this.kt_1.TEXTURE0);
    return true;
  };
  //region block: post-declaration
  protoOf(InternalHashMap).c4 = containsAllEntries;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  Unit_instance = new Unit();
  _stableSortingIsSupported = null;
  Companion_instance_3 = new Companion_3();
  Companion_instance_4 = new Companion_4();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  EmptyIterator_instance = new EmptyIterator();
  NaturalOrderComparator_instance = new NaturalOrderComparator();
  Companion_instance_8 = new Companion_8();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Pace_instance = new Pace();
  Companion_instance_10 = new Companion_10();
  Companion_instance_11 = new Companion_11();
  Companion_instance_12 = new Companion_12();
  Companion_instance_13 = new Companion_13();
  Glyphs_instance = new Glyphs();
  Companion_instance_14 = new Companion_14();
  M4_instance = new M4();
  Frame_instance = new Frame();
  Companion_instance_16 = new Companion_16();
  Companion_instance_17 = new Companion_17();
  Ease_instance = new Ease();
  //endregion
  mainWrapper();
  return _;
}));

//# sourceMappingURL=RopeCutGarden-web.js.map
