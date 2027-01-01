---
title: "Explicit Constraints"
description: "Ràng buộc tường minh"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đào tìm khái niệm</span><span class=\"nav-en\">Digging Out Concepts</span></span>"
  link: "/ch09/digging-out-concepts"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Quy trình là đối tượng miền</span><span class=\"nav-en\">Processes as Domain Objects</span></span>"
  link: "/ch09/processes-as-domain-objects"
---

<BiHeading anchor="explicit-constraints" en="Explicit Constraints" vi="Ràng buộc tường minh" />

<Parallel>
<template #en>

Constraints make up a particularly important category of model concepts. They often emerge implicitly, and expressing them explicitly can greatly improve a design.

</template>
<template #vi>

Ràng buộc tạo nên một danh mục đặc biệt quan trọng của các khái niệm model. Chúng thường xuất hiện ngầm, và việc biểu đạt chúng một cách tường minh có thể cải thiện thiết kế đáng kể.

</template>
</Parallel>

<Parallel>
<template #en>

Sometimes constraints find a natural home in an object or method. A "Bucket" object must guarantee the invariant that it does not hold more than its capacity.

</template>
<template #vi>

Đôi khi ràng buộc tìm được vị trí tự nhiên trong một đối tượng hay phương thức. Đối tượng "Bucket" phải đảm bảo bất biến rằng nó không chứa nhiều hơn dung tích của nó.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch09/misc-036.png" alt="illustration" />

<Parallel>
<template #en>

A simple invariant like this can be enforced using case logic in each operation capable of changing contents.

</template>
<template #vi>

Một bất biến đơn giản như thế này có thể được thực thi bằng logic điều kiện trong mỗi thao tác có thể thay đổi nội dung.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
class Bucket {
    private float capacity;
    private float contents;
    public void pourIn(float addedVolume) {
        if (contents + addedVolume > capacity) {
            contents = capacity;
        }
    else {
        contents = contents + addedVolume;
    }
}
}
```

<Parallel>
<template #en>

This logic is so simple that the rule is obvious. But you can easily imagine this constraint getting lost in a more complicated class. Let's factor it into a separate method, with a name that clearly and explicitly expresses the significance of the constraint.

</template>
<template #vi>

Logic này rất đơn giản đến mức quy tắc hiện ra rõ ràng. Nhưng bạn có thể dễ dàng hình dung ràng buộc này bị lạc mất trong một lớp phức tạp hơn. Hãy tách nó thành một phương thức riêng, với tên gọi thể hiện rõ ràng và tường minh ý nghĩa của ràng buộc.

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
class Bucket {
    private float capacity;
    private float contents;
```

<CodeCaption en="Code" vi="Mã lệnh" />

```
public void pourIn(float addedVolume) {
    float volumePresent = contents + addedVolume;
    contents = constrainedToCapacity(volumePresent);
}

private float constrainedToCapacity(float volumePlacedIn) {
    if (volumePlacedIn > capacity) return capacity;
    return volumePlacedIn;
}
}
```

<Parallel>
<template #en>

Both versions of this code enforce the constraint, but the second has a more obvious relationship to the model (the basic requirement of MODEL-DRIVEN DESIGN). This very simple rule was understandable in its original form, but when the rules being enforced are more complex, they start to overwhelm the object or operation they apply to, as any implicit concept does. Factoring the constraint into its own method allows us to give it an intention-revealing name that makes the constraint explicit in our design. It is now a named thing we can discuss. This approach also gives the constraint room. A more complex rule than this might easily produce a method longer than its caller (the pourIn() method, in this case). This way, the caller stays simple and focused on its task while the constraint can grow in complexity if need be.

</template>
<template #vi>

Cả hai phiên bản code đều thực thi ràng buộc, nhưng phiên bản thứ hai có mối quan hệ rõ ràng hơn với model (yêu cầu cơ bản của thiết kế hướng mô hình). Quy tắc rất đơn giản này dễ hiểu ở dạng ban đầu, nhưng khi các quy tắc được thực thi trở nên phức tạp hơn, chúng bắt đầu làm lu mờ đối tượng hoặc thao tác mà chúng áp dụng lên. Việc tách ràng buộc thành phương thức riêng cho phép ta đặt cho nó một cái tên bộc lộ ý định, làm cho ràng buộc trở nên tường minh trong thiết kế. Giờ đây nó là thứ có tên gọi mà ta có thể thảo luận. Cách tiếp cận này cũng cho ràng buộc thêm không gian. Một quy tắc phức tạp hơn thế này có thể dễ dàng tạo ra một phương thức dài hơn phương thức gọi nó (phương thức pourIn(), trong trường hợp này). Bằng cách này, phương thức gọi vẫn đơn giản và tập trung vào nhiệm vụ của mình trong khi ràng buộc có thể phát triển phức tạp nếu cần.

</template>
</Parallel>

<Parallel>
<template #en>

This separate method gives the constraint some room to grow, but there are lots of cases when a constraint just can't fit comfortably in a single method. Or even if the method stays simple, it may call on information that the object doesn't need for its primary responsibility. The rule may just have no good home in an existing object.

</template>
<template #vi>

Phương thức riêng này cho ràng buộc một ít không gian để phát triển, nhưng có nhiều trường hợp ràng buộc không thể nằm gọn trong một phương thức đơn lẻ. Hoặc ngay cả khi phương thức vẫn đơn giản, nó có thể cần đến thông tin mà đối tượng không cần cho trách nhiệm chính của mình. Quy tắc có thể đơn giản là không có nơi phù hợp trong đối tượng hiện có.

</template>
</Parallel>

<Parallel>
<template #en>

Here are some warning signs that a constraint is distorting the design of its host object.

</template>
<template #vi>

Dưới đây là một số dấu hiệu cảnh báo rằng một ràng buộc đang làm biến dạng thiết kế của đối tượng chủ.

</template>
</Parallel>

<Parallel>
<template #en>

1. Evaluating a constraint requires data that does not otherwise fit the object's definition.
2. Related rules appear in multiple objects, forcing duplication or inheritance between objects that are not otherwise a family.
3. A lot of design and requirements conversation revolves around the constraints, but in the implementation, they are hidden away in procedural code.

</template>
<template #vi>

1. Việc đánh giá một ràng buộc đòi hỏi dữ liệu không phù hợp với định nghĩa của đối tượng.
2. Các quy tắc liên quan xuất hiện trong nhiều đối tượng, buộc phải sao chép hoặc kế thừa giữa các đối tượng không phải là một gia đình.
3. Nhiều cuộc trò chuyện về thiết kế và yêu cầu xoay quanh các ràng buộc, nhưng trong phần cài đặt, chúng lại bị ẩn đi trong code thủ tục.

</template>
</Parallel>

<Parallel>
<template #en>

When the constraints are obscuring the object's basic responsibility, or when the constraint is prominent in the domain yet not prominent in the model, you can factor it out into an explicit object or even model it as a set of objects and relationships. (One in-depth, semiformal treatment of this subject can be found in The Object Constraint Language: Precise Modeling with UML [Warmer and Kleppe 1999].)

</template>
<template #vi>

Khi các ràng buộc đang che khuất trách nhiệm cơ bản của đối tượng, hoặc khi ràng buộc nổi bật trong domain nhưng không nổi bật trong model, bạn có thể tách nó thành một đối tượng tường minh hoặc thậm chí mô hình hóa nó như một tập hợp đối tượng và quan hệ. (Có thể tìm thấy một cách xử lý chuyên sâu, bán hình thức về chủ đề này trong The Object Constraint Language: Precise Modeling with UML [Warmer and Kleppe 1999].)

</template>
</Parallel>

<BiHeading anchor="explicit-constraints-s1" en="Example" vi="Example" />

<BiHeading anchor="explicit-constraints-s2" en="Review: Overbooking Policy" vi="Review: Overbooking Policy" />

<Parallel>
<template #en>

In Chapter 1, we worked with a common shipping business practice: booking 10 percent more cargo than the transports could handle. (Experience has taught shipping firms that this overbooking compensates for last-minute cancellations, so their ships will sail nearly full.)

</template>
<template #vi>

Trong Chương 1, chúng ta đã làm việc với một thực tiễn nghiệp vụ vận chuyển phổ biến: nhận đặt chỗ nhiều hơn 10 phần trăm so với sức chứa của phương tiện. (Kinh nghiệm đã dạy các công ty vận chuyển rằng việc nhận hàng vượt sức chứa (overbooking) này bù đắp cho các lần hủy vào phút chót, để tàu ra khơi gần đầy tải.)

</template>
</Parallel>

<Parallel>
<template #en>

This constraint on the association between Voyage and Cargo was made explicit, both in the diagrams and in the code, by adding a new class that represented the constraint.

</template>
<template #vi>

Ràng buộc này trên quan hệ giữa Voyage và Cargo đã được làm tường minh, cả trong sơ đồ lẫn trong code, bằng cách thêm một lớp mới đại diện cho ràng buộc.

</template>
</Parallel>

<img class="fig-inline" src="/figs/ch09/misc-037.png" alt="illustration" />

<Parallel>
<template #en>

To review the code and reasoning in the full example, see page 17.

</template>
<template #vi>

Để xem lại code và lý luận trong ví dụ đầy đủ, xem trang 17.

</template>
</Parallel>

