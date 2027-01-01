---
title: "Declarative Design"
description: "Thiết kế khai báo"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tính đóng của phép toán</span><span class=\"nav-en\">CLOSURE OF OPERATIONS</span></span>"
  link: "/ch10/closure-of-operations"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Các hướng khai triển</span><span class=\"nav-en\">Angles of Attack</span></span>"
  link: "/ch10/angles-of-attack"
---

<BiHeading anchor="declarative-design" en="Declarative Design" vi="Thiết kế khai báo" />

<Parallel>
<template #en>

ASSERTIONS can lead to much better designs, even with our relatively informal way of testing them. But there can be no real guarantees in handwritten software. To name just one way of evading ASSERTIONS, code could have additional side effects that were not specifically excluded. No matter how MODEL-DRIVEN our design is, we still end up writing procedures to produce the effect of the conceptual interactions. And we spend so much of our time writing boilerplate code that doesn't really add any meaning or behavior. This is tedious and fraught with error, and the bulk of it obscures the meaning of our model. (Some languages are better than others, but all require us to do a lot of grunt work.) INTENTION-REVEALING INTERFACES and the other patterns in this chapter help, but they can never give conventional object-oriented programs formal rigor.

</template>
<template #vi>

ASSERTION có thể dẫn tới những thiết kế tốt hơn nhiều, ngay cả với cách kiểm thử tương đối phi hình thức của chúng ta. Nhưng phần mềm viết tay không thể có bảo đảm thật sự. Chỉ cần kể một cách né ASSERTION: code có thể mang thêm side effect không bị loại trừ một cách cụ thể. Dù thiết kế của chúng ta hướng MODEL bao nhiêu, ta vẫn kết thúc bằng việc viết thủ tục để tạo hiệu ứng của các tương tác khái niệm. Và ta tốn rất nhiều thời gian viết code khuôn mẫu chẳng thực sự thêm nghĩa hay hành vi nào. Việc này nhàm chán và đầy rủi ro, và khối lượng của nó che khuất nghĩa của model. (Vài ngôn ngữ tốt hơn vài ngôn ngữ khác, nhưng ngôn ngữ nào cũng bắt ta làm nhiều việc lặt vặt.) INTENTION-REVEALING INTERFACE cùng các pattern khác trong chương này giúp được, nhưng chúng không bao giờ trao cho chương trình hướng đối tượng thông thường sự chặt chẽ hình thức.

</template>
</Parallel>

<Parallel>
<template #en>

These are some of the motivations behind declarative design. This term means many things to many people, but usually it indicates a way to write a program, or some part of a program, as a kind of executable specification. A very precise description of properties actually controls the software. In its various forms, this could be done through a reflection mechanism or at compile time through code generation (producing conventional code automatically, based on the declaration). This approach allows another developer to take the declaration at face value. It is an absolute guarantee.

</template>
<template #vi>

Đó là một số động cơ đứng sau thiết kế khai báo. Thuật ngữ này mang nhiều nghĩa với nhiều người, nhưng thường nó chỉ một cách viết một chương trình, hoặc một phần chương trình, như một loại specification chạy được. Một mô tả rất chính xác về thuộc tính thực sự điều khiển phần mềm. Dưới các dạng khác nhau, việc này có thể được thực hiện qua cơ chế reflection, hoặc lúc biên dịch qua sinh code (tự động tạo code thông thường dựa trên phần khai báo). Cách tiếp cận này cho phép một developer khác nhận phần khai báo theo đúng mặt chữ. Đó là một bảo đảm tuyệt đối.

</template>
</Parallel>

<Parallel>
<template #en>

Generating a running program from a declaration of model properties is a kind of Holy Grail of MODEL-DRIVEN DESIGN, but it does have its pitfalls in practice. For example, here are just two particular problems I've encountered more than once.

</template>
<template #vi>

Sinh một chương trình chạy được từ một phần khai báo thuộc tính của model là một dạng Chén Thánh của MODEL-DRIVEN DESIGN, nhưng trên thực tế nó có những bẫy riêng. Chẳng hạn, dưới đây chỉ là hai vấn đề cụ thể tôi đã gặp hơn một lần.

</template>
</Parallel>

<Parallel>
<template #en>

- A declaration language not expressive enough to do everything needed, but a framework that makes it very difficult to extend the software beyond the automated portion
- Code-generation techniques that cripple the iterative cycle by merging generated code into handwritten code in a way that makes regeneration very destructive

</template>
<template #vi>

- Một ngôn ngữ khai báo không đủ diễn đạt để làm mọi thứ cần thiết, cộng thêm một framework khiến việc mở rộng phần mềm ra ngoài phần tự động hóa trở nên rất khó khăn
- Các kỹ thuật sinh code làm què chu kỳ lặp bằng cách trộn code sinh với code viết tay theo cách khiến việc sinh lại rất phá hoại

</template>
</Parallel>

<Parallel>
<template #en>

The unintended consequence of many attempts at declarative design is the dumbing-down of the model and application, as developers, trapped by the limitations of the framework, enact design triage in order to get something delivered.

</template>
<template #vi>

Hệ quả ngoài ý muốn của nhiều nỗ lực thiết kế khai báo là làm nguội model và ứng dụng, khi developer bị giam trong giới hạn của framework, buộc phải thực hiện phân cấp thiết kế để kịp chuyển giao được gì đó.

</template>
</Parallel>

<Parallel>
<template #en>

Rule-based programming with an inference engine and a rule base is another promising approach to declarative design. Unfortunately, subtle issues can undermine this intention.

</template>
<template #vi>

Lập trình dựa trên quy tắc với một inference engine và một rule base là một hướng hứa hẹn khác của thiết kế khai báo. Tiếc rằng những vấn đề tinh tế có thể phá hỏng ý định này.

</template>
</Parallel>

<Parallel>
<template #en>

Although a rules-based program is declarative in principle, most systems have "control predicates" that were added to allow performance tuning. This control code introduces side effects, so that the behavior is no longer dictated completely by the declared rules. Adding, removing, or reordering the rules can cause unexpected, incorrect results. Therefore, a logic programmer has to be careful to keep the effect of code obvious, just as an object programmer does.

</template>
<template #vi>

Dù một chương trình dựa trên quy tắc về nguyên tắc là khai báo, phần lớn hệ thống có các "control predicate" được thêm vào để tinh chỉnh hiệu năng. Code điều khiển này đưa side effect vào, khiến hành vi không còn hoàn toàn do các quy tắc đã khai báo quyết định. Thêm, bớt, hay đổi thứ tự quy tắc đều có thể gây kết quả bất ngờ, sai. Vì vậy một lập trình viên logic phải cẩn trọng giữ hiệu ứng của code hiển nhiên, chẳng khác gì lập trình viên object.

</template>
</Parallel>

<Parallel>
<template #en>

Many declarative approaches can be corrupted if the developers bypass them intentionally or unintentionally. This is likely when the system is difficult to use or overly restrictive. Everyone has to follow the rules of the framework in order to get the benefits of a declarative program.

</template>
<template #vi>

Nhiều cách tiếp cận khai báo có thể bị tha hóa nếu developer cố tình hoặc vô tình đi đường vòng. Điều này dễ xảy ra khi hệ thống khó dùng hoặc hạn chế quá mức. Mọi người đều phải tuân theo quy tắc của framework để nhận được lợi ích của một chương trình khai báo.

</template>
</Parallel>

<Parallel>
<template #en>

The greatest value I've seen delivered has been when a narrowly scoped framework automates a particularly tedious and error-prone aspect of the design, such as persistence and object-relational mapping. The best of these unburden developers of drudge work while leaving them complete freedom to design.

</template>
<template #vi>

Giá trị lớn nhất tôi từng thấy được chuyển giao là khi một framework phạm vi hẹp tự động hóa một khía cạnh đặc biệt nhàm chán và dễ lỗi của thiết kế, như persistence và mapping object-relational. Những cái tốt nhất trong số đó gỡ khỏi developer việc lặt vặt mà vẫn để lại trọn vẹn tự do thiết kế cho họ.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s1" en="Domain-Specific Languages" vi="Domain-Specific Language" />

<Parallel>
<template #en>

An interesting approach that is sometimes declarative is the domainspecific language. In this style, client code is written in a programming language tailored to a particular model of a particular domain. For example, a language for shipping systems might include terms such as cargo and route, along with syntax for associating them. The program is then compiled, often into a conventional object-oriented language, where a library of classes provides implementations for the terms in the language.

</template>
<template #vi>

Một hướng thú vị đôi khi mang tính khai báo là ngôn ngữ chuyên biệt cho domain. Với phong cách này, code client được viết bằng một ngôn ngữ lập trình được may đo cho một model cụ thể của một domain cụ thể. Chẳng hạn, một ngôn ngữ cho hệ thống vận tải có thể gồm các thuật ngữ như cargo và route, cùng cú pháp để kết hợp chúng. Chương trình rồi được biên dịch, thường sang một ngôn ngữ hướng đối tượng thông thường, nơi một thư viện class cung cấp cài đặt cho các thuật ngữ của ngôn ngữ.

</template>
</Parallel>

<Parallel>
<template #en>

In such a language, programs can be extremely expressive, and make the strongest connection with the UBIQUITOUS LANGUAGE. This is an exciting concept, but domain-specific languages also have their drawbacks in the approaches I've seen based on object-oriented technology.

</template>
<template #vi>

Trong một ngôn ngữ như vậy, chương trình có thể cực kỳ diễn đạt, và tạo nên sự kết nối chặt nhất với UBIQUITOUS LANGUAGE. Đây là một khái niệm hấp dẫn, nhưng ngôn ngữ chuyên biệt cũng có những nhược điểm trong các cách làm tôi từng thấy dựa trên công nghệ hướng đối tượng.

</template>
</Parallel>

<Parallel>
<template #en>

To refine the model, a developer needs to be able to modify the language. This may involve modifying grammar declarations and other language-interpreting features, as well as modifying underlying class libraries. I'm all in favor of learning advanced technology and design concepts, but we have to soberly assess the skills of a particular team, as well as the likely skills of future maintenance teams. Also, there is value in the seamlessness of an application and a model implemented in the same language. Another drawback is that it can be difficult to refactor client code to conform to a revised model and its associated domain-specific language. Of course, someone may come up with a technical fix for the refactoring problems.

</template>
<template #vi>

Để tinh luyện model, một developer cần có khả năng sửa ngôn ngữ. Việc này có thể đụng tới việc sửa khai báo ngữ pháp và các bộ phận thông dịch ngôn ngữ khác, cũng như sửa các thư viện class nền. Tôi rất ủng hộ việc học công nghệ và khái niệm thiết kế cấp cao, nhưng ta phải tỉnh táo đánh giá kỹ năng của một nhóm cụ thể, cũng như kỹ năng khả hữu của các nhóm bảo trì tương lai. Ngoài ra, có giá trị ở tính liền mạch khi ứng dụng và model được cài bằng cùng một ngôn ngữ. Một nhược điểm khác là khó tái cấu trúc code client cho khớp với một model hiệu chỉnh cùng ngôn ngữ chuyên biệt đi kèm. Dĩ nhiên, có thể ai đó sẽ nghĩ ra biện pháp kỹ thuật cho các vấn đề tái cấu trúc ấy.

</template>
</Parallel>

<Parallel>
<template #en>

This technique might be most useful for very mature models, perhaps where client code is being written by a different team. Generally, such setups lead to the poisonous distinction between highly technical framework builders and technically unskilled application builders, but it doesn't have to be that way.

</template>
<template #vi>

Kỹ thuật này có lẽ hữu dụng nhất với các model rất chín muồi, có khi là nơi code client đang do một nhóm khác viết. Nhìn chung, cách sắp đặt đó dẫn tới sự phân biệt độc hại giữa người dựng framework kỹ thuật cao và người dựng ứng dụng thiếu kỹ thuật, nhưng không nhất thiết phải như vậy.

</template>
</Parallel>

<Parallel>
<template #en>

In the scheme programming language, something very similar is part of standard programming style, so that the expressiveness of a domain-specific language can be created without bifurcating the system.

</template>
<template #vi>

Trong ngôn ngữ lập trình Scheme, một thứ rất tương tự là một phần của phong cách lập trình chuẩn, nhờ vậy tính diễn đạt của một ngôn ngữ chuyên biệt có thể được tạo ra mà không phải chia đôi hệ thống.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s2" en="A Declarative Style of Design" vi="Một phong cách thiết kế khai báo" />

<Parallel>
<template #en>

Once your design has INTENTION-REVEALING INTERFACES, SIDEEFFECT-FREE FUNCTIONS, and ASSERTIONS, you are edging into declarative territory. Many of the benefits of declarative design are obtained once you have combinable elements that communicate their meaning, and have characterized or obvious effects, or no observable effects at all.

</template>
<template #vi>

Một khi thiết kế của bạn đã có INTENTION-REVEALING INTERFACE, SIDE-EFFECT-FREE FUNCTION, và ASSERTION, bạn đang lấn dần sang lãnh địa khai báo. Phần nhiều lợi ích của thiết kế khai báo có được ngay khi bạn có các phần tử tổ hợp được truyền đạt nghĩa của chúng, kèm hiệu ứng đã được đặc trưng hóa hoặc hiển nhiên, hoặc chẳng có hiệu ứng quan sát được nào.

</template>
</Parallel>

<Parallel>
<template #en>

A supple design can make it possible for the client code to use a declarative style of design. To illustrate, the next section will bring together some of the patterns in this chapter to make the SPECIFICATION more supple and declarative.

</template>
<template #vi>

Một thiết kế mềm dẻo có thể làm cho code client dùng được một phong cách thiết kế khai báo. Để minh họa, mục tiếp theo sẽ gộp vài pattern trong chương này lại nhằm làm cho SPECIFICATION mềm dẻo và mang tính khai báo hơn.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s3" en="Extending SPECIFICATIONS in a Declarative Style" vi="Mở rộng SPECIFICATION theo phong cách khai báo" />

<Parallel>
<template #en>

Chapter 9 covered the basic concept of SPECIFICATION, the roles it can play in a program, and some sense of what is involved in implementation. Now let's take a look at a few bells and whistles that can be very useful in some situations with complicated rules.

</template>
<template #vi>

Chương 9 đã bàn khái niệm cơ bản của SPECIFICATION, các vai trò nó có thể đóng trong một chương trình, và phần nào đó cảm giác về những gì việc cài đặt đòi hỏi. Giờ hãy xem vài phụ kiện có thể rất hữu dụng trong một số tình huống với quy tắc phức tạp.

</template>
</Parallel>

<Parallel>
<template #en>

From the Ground Up A different paradigm might handle domainspecific languages better than objects. In the Scheme programming language, a representative of the "functional programming" family, something very similar is part of standard programming style, so that the expressiveness of a domain-specific language can be created without bifurcating the system.

</template>
<template #vi>

Từ nền móng lên: một paradigm khác có thể xử lý ngôn ngữ chuyên biệt tốt hơn object. Trong ngôn ngữ Scheme — đại diện của họ "lập trình hàm" — một thứ rất tương tự là một phần của phong cách lập trình chuẩn, nhờ vậy tính diễn đạt của một ngôn ngữ chuyên biệt có thể được tạo ra mà không phải chia đôi hệ thống.

</template>
</Parallel>

<Parallel>
<template #en>

SPECIFICATION is an adaptation of an established formalism, the predicate. Predicates have other useful properties that we can draw on, selectively.

</template>
<template #vi>

SPECIFICATION là một sự thích nghi của một hình thức đã có nền lâu đời: vị từ. Vị từ có những tính chất hữu dụng khác mà ta có thể tận dụng, một cách chọn lọc.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s4" en="Combining SPECIFICATIONS Using Logical Operators" vi="Kết hợp các SPECIFICATION bằng toán tử logic" />

<Parallel>
<template #en>

When using SPECIFICATIONS, you quickly come across situations in which you would like to combine them. As just mentioned, a SPECIFICATION is an example of a predicate, and predicates can be combined and modified with the operations "AND," "OR," and "NOT." These logical operations are closed under predicates, so SPECIFICATION combinations will exhibit CLOSURE OF OPERATIONS.

</template>
<template #vi>

Khi dùng SPECIFICATION, bạn chóng gặp tình huống muốn kết hợp chúng. Như vừa nhắc, SPECIFICATION là một ví dụ về vị từ, và vị từ có thể được kết hợp và chỉnh sửa bằng các phép "AND", "OR", và "NOT". Các phép logic này đóng dưới tập vị từ, nên các tổ hợp SPECIFICATION sẽ thể hiện CLOSURE OF OPERATIONS.

</template>
</Parallel>

<Parallel>
<template #en>

As significant generalized capability is built into SPECIFICATIONS, it becomes very useful to create an abstract class or interface that can be used for SPECIFICATIONS of all sorts. This means typing arguments as some high-level abstract class.

</template>
<template #vi>

Khi một năng lực tổng quát đáng kể được dựng sẵn vào SPECIFICATION, việc tạo một class hay interface trừu tượng dùng được cho đủ loại SPECIFICATION trở nên rất hữu dụng. Nghĩa là gõ các tham số theo một class trừu tượng cấp cao nào đó.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public interface Specification {
    boolean isSatisfiedBy(Object candidate);
}
```

<Parallel>
<template #en>

This abstraction calls for a guard clause at the beginning of the method, but otherwise it does not affect functionality. For example, the Container Specification (from the example in Chapter 9, on page 236) would be modified this way:

</template>
<template #vi>

Sự trừu tượng hóa này đòi một guard clause ở đầu method, nhưng ngoài ra nó không ảnh hưởng chức năng. Chẳng hạn, Container Specification (từ ví dụ Chương 9, trang 236) sẽ bị sửa theo cách này:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class ContainerSpecification implements Specification {
    private ContainerFeature requiredFeature;
    public ContainerSpecification(ContainerFeature required) {
        requiredFeature = required;
    }
boolean isSatisfiedBy(Object candidate){
    if (!candidate instanceof Container) return false;
    return (Container)candidate.getFeatures().contains(requiredFeature);
}
}
```

<Parallel>
<template #en>

Now, let's extend the Specification interface by adding the three new operations:

</template>
<template #vi>

Giờ, hãy mở rộng interface Specification bằng cách thêm ba phép toán mới:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public interface Specification {
    boolean isSatisfiedBy(Object candidate);
    Specification and(Specification other);
    Specification or(Specification other);
    Specification not();
}
```

<Parallel>
<template #en>

Recall that some Container Specifications were configured to require ventilated Containers and others to require armored Containers. A chemical that is both volatile and explosive would, presumably, need both of these SPECIFICATIONS. Easily done, using the new methods.

</template>
<template #vi>

Nhớ lại rằng vài Container Specification được cấu hình để đòi Container thông gió, số khác đòi Container bọc giáp. Một hóa chất vừa dễ bay hơi vừa dễ nổ hẳn cần cả hai SPECIFICATION này. Dễ làm, với các method mới.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Specification ventilated = new ContainerSpecification(VENTILATED);
Specification armored = new ContainerSpecification(ARMORED);
Specification both = ventilated.and(armored);
```

<Parallel>
<template #en>

The declaration defines a new Specification object with the expected properties. This combination would have required a more complicated Container Specification, and would still have been special purpose.

</template>
<template #vi>

Phần khai báo định nghĩa một object Specification mới với đúng các thuộc tính kỳ vọng. Tổ hợp này lẽ ra đòi hỏi một Container Specification phức tạp hơn, và vẫn sẽ là thứ chuyên dụng.

</template>
</Parallel>

<Parallel>
<template #en>

Suppose we had more than one kind of ventilated Container. It might not matter for some items which kind they were packed into. They could be placed in either type.

</template>
<template #vi>

Giả sử ta có hơn một loại Container thông gió. Với một số món đồ, có thể chẳng quan trọng nó được xếp vào loại nào. Chúng có thể được đặt vào cả hai loại.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Specification ventilatedType1 = new ContainerSpecification(VENTILATED_TYPE_1);
Specification ventilatedType2 = new ContainerSpecification(VENTILATED_TYPE_2);
Specification either = ventilatedType1.or(ventilatedType2);
```

<Parallel>
<template #en>

If it was considered wasteful to store sand in specialized containers, we could prohibit it by SPECIFYING a "cheap" container with no special features.

</template>
<template #vi>

Nếu thấy lãng phí khi chứa cát trong container chuyên biệt, ta có thể cấm điều đó bằng cách đặc tả một container "rẻ" không có đặc điểm gì đặc biệt.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
Specification cheap = (ventilated.not()).and(armored.not());
```

<Parallel>
<template #en>

This constraint would have prevented some of the suboptimal behavior of the prototype warehouse packer discussed in Chapter 9.

</template>
<template #vi>

Ràng buộc này lẽ ra đã ngăn được một phần hành vi chưa tối ưu của trình xếp kho nguyên mẫu đã bàn ở Chương 9.

</template>
</Parallel>

<Parallel>
<template #en>

The ability to build complex specifications out of simple elements increases the expressiveness of the code. The combinations are written in a declarative style.

</template>
<template #vi>

Khả năng dựng specification phức tạp từ các phần tử đơn giản làm tăng tính diễn đạt của code. Các tổ hợp được viết theo phong cách khai báo.

</template>
</Parallel>

<Parallel>
<template #en>

Depending on how SPECIFICATIONS are implemented, these operators may be easy or difficult to provide. What follows is a very simple implementation, which would be inefficient in some situations and quite practical in others. It is meant as an explanatory example. Like any pattern, there are many ways to implement it.

</template>
<template #vi>

Tùy theo cách cài đặt SPECIFICATION, các toán tử này có thể dễ hoặc khó cung cấp. Sau đây là một cài đặt rất đơn giản, sẽ kém hiệu quả trong vài tình huống và khá thực tế trong vài tình huống khác. Nó chỉ nhằm làm ví dụ giải thích. Như mọi pattern, có nhiều cách cài đặt.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch10/misc-052.png" alt="illustration" />

<CodeCaption en="Code" vi="Mã lệnh" />

```
public AndSpecification(Specification x, Specification y) {
    one = x;
    other = y;
}

public boolean isSatisfiedBy(Object candidate) {
    return one.isSatisfiedBy(candidate) && other.isSatisfiedBy(candidate);
}
}

public class OrSpecification extends AbstractSpecification {
    Specification one;
    Specification other;
    public OrSpecification(Specification x, Specification y) {
        one = x;
        other = y;
    }

public boolean isSatisfiedBy(Object candidate) {
    return one.isSatisfiedBy(candidate) || other.isSatisfiedBy(candidate);
}
}

public class NotSpecification extends AbstractSpecification {
    Specification wrapped;
    public NotSpecification(Specification x) {
        wrapped = x;
    }

public boolean isSatisfiedBy(Object candidate) {
    return !wrapped.isSatisfiedBy(candidate);
}
}
```

<Parallel>
<template #en>

This code was written to be as easy as possible to read in a book. As I said, there may be situations in which this is inefficient. However, other implementation options are possible that would minimize object count or boost speed, or perhaps be compatible with idiosyncratic technologies present in some project. The important thing is a model that captures the key concepts of the domain, along with an implementation that is faithful to that model. That leaves a lot of room to solve performance problems.

</template>
<template #vi>

Code này được viết sao cho dễ đọc trong sách nhất có thể. Như tôi đã nói, có thể có những tình huống nó kém hiệu quả. Tuy vậy, các lựa chọn cài đặt khác khả thi: tối thiểu hóa số object, hoặc tăng tốc, hoặc tương thích với các công nghệ lập dị có mặt trong một số dự án. Điều quan trọng là một model ghi nhận các khái niệm then chốt của domain, cùng một cài đặt trung thành với model đó. Còn lại rất nhiều dư địa để giải bài toán hiệu năng.

</template>
</Parallel>

<Parallel>
<template #en>

Also, this full generality is not needed in many cases. In particular, AND tends to be used a lot more than the others, and it also tends to create less implementation complexity. Don't be afraid to implement only AND, if that is all you need.

</template>
<template #vi>

Ngoài ra, tính tổng quát trọn vẹn này không cần thiết trong nhiều trường hợp. Cụ thể, AND có khuynh hướng được dùng nhiều hơn hẳn các phép kia, và cũng tạo ra ít độ phức tạp cài đặt hơn. Đừng ngại chỉ cài AND, nếu đó là tất cả những gì bạn cần.

</template>
</Parallel>

<Parallel>
<template #en>

Way back in Chapter 2, in the example dialog on page 30, the developers had apparently not implemented the "satisfied by" behavior of their SPECIFICATION. Up to that point, the SPECIFICATION had been used only for building to order. Even so, the abstraction was intact, and adding functionality was relatively easy. Using a pattern doesn't mean building features you don't need. They can be added later, as long as the concepts don't get muddled.

</template>
<template #vi>

Ngay từ Chương 2, trong đoạn hội thoại ví dụ ở trang 30, có vẻ các developer đã chưa cài hành vi "satisfied by" của SPECIFICATION. Cho đến lúc đó, SPECIFICATION chỉ từng được dùng cho việc tạo theo đơn đặt hàng. Dù vậy, trừu tượng vẫn còn nguyên vẹn, và việc thêm chức năng khá dễ. Dùng một pattern không có nghĩa là dựng những tính năng mình chưa cần. Chúng có thể được thêm sau, miễn là các khái niệm không bị hòa lẫn.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s5" en="Example" vi="Ví dụ" />

<BiHeading anchor="declarative-design-s6" en="One Alternative Implementation of COMPOSITE SPECIFICATION" vi="Một cài đặt thay thế của COMPOSITE SPECIFICATION" />

<Parallel>
<template #en>

Some implementation environments don't accommodate very fine grained objects very well. I once worked on a project with an object database that insisted on giving an object ID to every object and then tracking it. Each object had lots of overhead in memory space and performance, and total address space was a limiting factor. I employed SPECIFICATIONS at some important points in the domain design, which I think was a good decision. But I used a slightly more elaborate version of the implementation described in this chapter, which was definitely a mistake. It resulted in millions of very fine grained objects that contributed to bogging the system down.

</template>
<template #vi>

Một số môi trường cài đặt không dung nạp tốt các object hạt rất mịn. Tôi từng làm một dự án với một cơ sở dữ liệu object khăng khăng gán object ID cho mọi object rồi theo dõi nó. Từng object ôm rất nhiều chi phí về không gian bộ nhớ và hiệu năng, và tổng không gian định danh là một yếu tố giới hạn. Tôi đã dùng SPECIFICATION ở vài điểm quan trọng trong thiết kế domain, điều tôi nghĩ là một quyết định đúng. Nhưng tôi dùng một bản cài hơi cầu kỳ hơn bản mô tả trong chương này, và đó chắc chắn là một sai lầm. Nó sinh ra hàng triệu object rất mịn, góp phần làm hệ thống ngụp.

</template>
</Parallel>

<Parallel>
<template #en>

Here is an example of an alternative implementation that encodes the composite SPECIFICATION as a string or array encoding the logical expression, to be interpreted at runtime.

</template>
<template #vi>

Đây là ví dụ về một cài đặt thay thế, mã hóa SPECIFICATION tổ hợp thành một chuỗi hoặc mảng mã hóa biểu thức logic, để được thông dịch lúc chạy.

</template>
</Parallel>

<Parallel>
<template #en>

(Don't worry if you do not see how you would implement this. The important thing is to realize that there are many ways of implementing a SPECIFICATION with logical operators, and so if the simple one is not practical in your situation, you have options.)

</template>
<template #vi>

(Đừng lo nếu bạn không thấy mình sẽ cài đặt thế nào. Điều quan trọng là nhận ra rằng có nhiều cách cài một SPECIFICATION với các toán tử logic; vậy nếu cách đơn giản không thực tế với hoàn cảnh của bạn, bạn vẫn còn lựa chọn.)

</template>
</Parallel>

<BiHeading anchor="declarative-design-s7" en="SPECIFICATION Stack Content for &quot;Cheap Container&quot;" vi="Nội dung stack SPECIFICATION cho Container rẻ" />

<Parallel>
<template #en>

| Top   | AndSpecificationOperator (FLYWEIGHT)   |
|-------|----------------------------------------|
|       | NotSpecificationOperator (FLYWEIGHT)   |
|       | Armored                                |
|       | NotSpecificationOperator               |
|       | Ventilated                             |

</template>
<template #vi>

| Đỉnh  | AndSpecificationOperator (FLYWEIGHT)   |
|-------|----------------------------------------|
|       | NotSpecificationOperator (FLYWEIGHT)   |
|       | Armored                                |
|       | NotSpecificationOperator               |
|       | Ventilated                             |

</template>
</Parallel>

<Parallel>
<template #en>

When you want to test a candidate, you have to interpret this structure, which can be done by popping off each element, then evaluating it or popping off the next as required by an operator. You would end up with this:

</template>
<template #vi>

Khi muốn thử một candidate, bạn phải thông dịch cấu trúc này, việc có thể được thực hiện bằng cách pop từng phần tử ra, rồi đánh giá nó hoặc pop phần tử kế tiếp theo yêu cầu của toán tử. Cuối cùng bạn sẽ thu được:

</template>
</Parallel>

<Parallel>
<template #en>

and(not(armored), not(ventilated))

</template>
<template #vi>

and(not(armored), not(ventilated))

</template>
</Parallel>

<Parallel>
<template #en>

This design has pros (+) and cons (-):

</template>
<template #vi>

Thiết kế này có ưu (+) và nhược (-):

</template>
</Parallel>

<Parallel>
<template #en>

+ Low object count
+ Efficient use of memory
- Requires more sophisticated developers

</template>
<template #vi>

+ Ít object
+ Dùng bộ nhớ hiệu quả
- Đòi hỏi developer tinh tế hơn

</template>
</Parallel>

<Parallel>
<template #en>

You have to find an implementation with trade-offs that work for your circumstances. The same pattern and model can underlie very different implementations.

</template>
<template #vi>

Bạn phải tìm một cài đặt có những sự đánh đổi chạy được với hoàn cảnh của bạn. Cùng một pattern và model có thể nằm dưới những cài đặt rất khác nhau.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s8" en="Subsumption" vi="Phép bao hàm (subsumption)" />

<Parallel>
<template #en>

This final feature is not usually needed and can be difficult to implement, but every now and then it solves a really hard problem. It also elucidates the meaning of a SPECIFICATION.

</template>
<template #vi>

Tính năng cuối này thường không cần đến và có thể khó cài đặt, nhưng thỉnh thoảng nó giải được một bài toán thực sự khó. Nó còn làm sáng tỏ nghĩa của một SPECIFICATION.

</template>
</Parallel>

<Parallel>
<template #en>

Consider again the chemical warehouse packer from the example on page 235. Recall that each Chemical had a Container Specification, and the Packer SERVICE guaranteed that all these would be satisfied when Drums are assigned to Containers. All is well . . . until someone changes the regulations.

</template>
<template #vi>

Hãy nghĩ lại trình xếp kho hóa chất trong ví dụ trang 235. Nhớ rằng mỗi Chemical có một Container Specification, và SERVICE Packer bảo đảm mọi specification ấy được thỏa mãn khi các Drum được gán vào Container. Mọi thứ đều êm . . . cho tới khi có người thay đổi quy định.

</template>
</Parallel>

<Parallel>
<template #en>

Every few months a new set of rules is issued, and our users would like to be able to produce a list of the chemical types that now have more stringent requirements.

</template>
<template #vi>

Cách vài tháng, một bộ quy tắc mới được ban hành, và người dùng của ta muốn lấy được danh sách các loại hóa chất nay có yêu cầu khắt khe hơn.

</template>
</Parallel>

<Parallel>
<template #en>

<FigRef figs="10.15">Figure 10.15</FigRef> The SPECIFICATION for a gasoline container has been tightened.

</template>
<template #vi>

<FigRef figs="10.15">Hình 10.15</FigRef> SPECIFICATION cho container xăng đã bị siết chặt.

</template>
</Parallel>

<Parallel>
<template #en>

Of course, we could give a partial answer (and one the users probably also want) by running a validation of each Drum in the inventory, with the new SPECIFICATIONS in place, and finding all those that no longer meet the SPEC. This would tell the users which Drums in the existing inventory they need to move.

</template>
<template #vi>

Tất nhiên, ta có thể đưa một câu trả lời một phần (và là câu người dùng nhiều khả năng cũng muốn) bằng cách chạy kiểm tra hợp lệ từng Drum trong tồn kho, với các SPECIFICATION mới có hiệu lực, và tìm mọi Drum không còn thỏa mãn spec. Điều đó sẽ cho người dùng biết những Drum nào trong tồn kho hiện có cần di chuyển.

</template>
</Parallel>

<Parallel>
<template #en>

But what they asked for was a list of chemicals whose handling has become more stringent. Perhaps there are none in-house right now, or perhaps they just happened to be packed into a more stringent container. In either case, the report just described would not list them.

</template>
<template #vi>

Nhưng cái họ yêu cầu là danh sách các hóa chất mà cách xử lý đã trở nên khắt khe hơn. Có khi hiện không có loại nào trong kho, hoặc có khi chúng tình cờ đang được xếp trong một container khắt khe hơn. Trong cả hai trường hợp, báo cáo vừa mô tả sẽ không liệt kê chúng.

</template>
</Parallel>

<Parallel>
<template #en>

Let's introduce a new operation for directly comparing two SPECIFICATIONS.

</template>
<template #vi>

Hãy giới thiệu một phép toán mới để so sánh trực tiếp hai SPECIFICATION.

</template>
</Parallel>

<Parallel>
<template #en>

boolean subsumes(Specification other);

</template>
<template #vi>

boolean subsumes(Specification other);

</template>
</Parallel>

<Parallel>
<template #en>

A more stringent SPEC subsumes a less stringent one. It could take its place without any previous requirement being neglected.

</template>
<template #vi>

Một spec khắt khe hơn bao hàm (subsume) một spec lỏng hơn. Nó có thể thế chỗ spec kia mà không bỏ sót bất kỳ yêu cầu trước đó nào.

</template>
</Parallel>

<figure id="fig-10-15" data-figs="10.15">
  <img src="/figs/ch10/fig-10-15.png" alt="Fig. 10.15" />
  <figcaption><strong>Fig. 10.15</strong> The SPECIFICATION for a gasoline container has been tightened.<br><strong>Hình 10.15</strong> SPECIFICATION cho container xăng đã bị siết chặt.</figcaption>
</figure>

<Parallel>
<template #en>

In the language of SPECIFICATION, we would say that the new SPECIFICATION subsumes the old SPECIFICATION, because any candidate that would satisfy the new SPEC would also satisfy the old.

</template>
<template #vi>

Bằng ngôn ngữ SPECIFICATION, ta nói rằng SPECIFICATION mới subsume SPECIFICATION cũ, vì bất kỳ candidate nào thỏa mãn spec mới cũng sẽ thỏa mãn spec cũ.

</template>
</Parallel>

<Parallel>
<template #en>

If each of these SPECIFICATIONS is viewed as a predicate, subsumption is equivalent to logical implication. Using conventional notation, A➝Bmeans that statement A implies statement B, so that if A is true, B is also true.

</template>
<template #vi>

Nếu mỗi SPECIFICATION trong số này được nhìn như một vị từ, phép bao hàm tương đương với suy luận logic. Dùng ký hiệu thông thường, A➝B nghĩa là phát biểu A kéo theo phát biểu B, sao cho nếu A đúng thì B cũng đúng.

</template>
</Parallel>

<Parallel>
<template #en>

Let's apply this logic to our container-matching needs. When a SPECIFICATION is being changed, we would like to know if the proposed new SPEC meets all the conditions of the old one.

</template>
<template #vi>

Hãy áp logic này cho nhu cầu đối chiếu container của ta. Khi một SPECIFICATION đang được thay đổi, ta muốn biết spec mới được đề xuất có đáp ứng đủ mọi điều kiện của spec cũ hay không.

</template>
</Parallel>

<Parallel>
<template #en>

New Spec ➝ Old Spec That is, if the new spec is true, then the old spec is also true. Proving a logical implication in a general way is very difficult, but special cases can be easy. For example, particular parameterized SPECS can define their own subsumption rule.

</template>
<template #vi>

Spec mới ➝ Spec cũ Nghĩa là: nếu spec mới đúng thì spec cũ cũng đúng. Chứng minh một suy luận logic theo cách tổng quát là rất khó, nhưng các trường hợp đặc biệt có thể dễ. Chẳng hạn, các spec tham số hóa cụ thể có thể tự định nghĩa quy tắc bao hàm của riêng mình.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public class MinimumAgeSpecification {
    int threshold;
    public boolean isSatisfiedBy(Person candidate) {
        return candidate.getAge() >= threshold;
    }

public boolean subsumes(MinimumAgeSpecification other) {
    return threshold >= other.getThreshold();
}
}
A JUnit test might contain this: drivingAge = new MinimumAgeSpecification(16);
votingAge = new MinimumAgeSpecification(18);
assertTrue(votingAge.subsumes(drivingAge));
```

<Parallel>
<template #en>

Another practical special case, one suited to address the Container Specification problem, is a SPECIFICATION interface combining subsumption with the single logical operator AND.

</template>
<template #vi>

Một trường hợp đặc biệt thực dụng khác, phù hợp để giải bài toán Container Specification, là một interface SPECIFICATION kết hợp subsumption với toán tử logic đơn lẻ AND.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public interface Specification {
    boolean isSatisfiedBy(Object candidate);
    Specification and(Specification other);
    boolean subsumes(Specification other);
}
```

<Parallel>
<template #en>

Proving implication with only the AND operator is simple:

</template>
<template #vi>

Chứng minh suy luận với chỉ toán tử AND là đơn giản:

</template>
</Parallel>



<Parallel>
<template #en>

or, in a more complicated case:

</template>
<template #vi>

hoặc, trong một trường hợp phức tạp hơn:

</template>
</Parallel>



<Parallel>
<template #en>

So if the Composite Specification is able to collect all the leaf SPECIFICATIONS that are "ANDed" together, then all we have to do is check that the subsuming SPECIFICATION has all the leaves that the subsumed one has, and maybe some extra ones as well-its leaves are a superset of the other SPEC's set of leaves.

</template>
<template #vi>

Vậy nếu Composite Specification gom được mọi SPECIFICATION lá được "AND" lại với nhau, thì tất cả những gì ta phải làm là kiểm tra xem spec bao hàm có đủ mọi lá mà spec bị bao hàm có — có thể cộng thêm vài lá nữa — tức là tập lá của nó là một tập cha của tập lá của spec kia.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public boolean subsumes(Specification other) {
    if (other instanceof CompositeSpecification) {
        Collection otherLeaves = (CompositeSpecification) other.leafSpecifications();
        Iterator it = otherLeaves.iterator();
        while (it.hasNext()) {
            if (!leafSpecifications().contains(it.next())) return false;
        }
}
else {
    if (!leafSpecifications().contains(other)) return false;
}
return true;
}
```

<Parallel>
<template #en>

This interaction could be enhanced to compare carefully chosen parameterized leaf SPECIFICATIONS and some other complications. Unfortunately, when OR and NOT are included, these proofs become much more involved. In most situations it is best to avoid such complexity by making a choice, either forgoing some of the operators or forgoing subsumption. If both are needed, consider carefully if the benefit is great enough to justify the difficulty.

</template>
<template #vi>

Tương tác này có thể được nâng cấp để so sánh các spec lá tham số hóa được chọn kỹ và vài biến thể phức tạp khác. Tiếc rằng khi có OR và NOT, những chứng minh này trở nên rắc rối hơn nhiều. Trong phần lớn tình huống, tốt nhất là tránh độ phức tạp đó bằng một lựa chọn: hoặc từ bỏ vài toán tử, hoặc từ bỏ subsumption. Nếu cả hai đều cần thiết, hãy cân nhắc kỹ xem lợi ích có đủ lớn để biện minh cho khó khăn hay không.

</template>
</Parallel>

<BiHeading anchor="declarative-design-s9" en="Aristotle on SPECIFICATIONS" vi="Aristotle bàn về SPECIFICATION" />

<CodeCaption en="Code" vi="Mã lệnh" />

```
All men are mortal. Specification manSpec = new ManSpecification();
Specification mortalSpec = new MortalSpecification();
assert manSpec.subsumes(mortalSpec);
Aristotle is a man. Man aristotle = new Man();
assert manSpec.isSatisfiedBy(aristotle);
Therefore, Aristotle is mortal. assert mortalSpec.isSatisfiedBy(aristotle);
```

