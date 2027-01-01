---
title: "Object Creation"
description: "Tạo đối tượng"
aside: false
prev:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Đi qua từng kịch bản mẫu</span><span class=\"nav-en\">Walking Through Scenarios</span></span>"
  link: "/ch07/walking-through-scenarios"
next:
  text: "<span class=\"nav-bi\"><span class=\"nav-vi\">Tạm dừng để tái cấu trúc: phương án thiết kế Aggregate khác</span><span class=\"nav-en\">Pause for Refactoring: An Alternative Design of the Cargo AGGREGATE</span></span>"
  link: "/ch07/pause-for-refactoring-an-alternative-design-of-the-cargo-aggregate"
---

<BiHeading anchor="object-creation" en="Object Creation" vi="Tạo đối tượng" />

<BiHeading anchor="object-creation-s1" en="FACTORIES and Constructors for Cargo" vi="FACTORIES and Constructors for Cargo" />

<Parallel>
<template #en>

Even if we have a fancy FACTORY for Cargo, or use another Cargo as the FACTORY, as in the "Repeat Business" scenario, we still have to have a primitive constructor. We would like the constructor to produce an object that fulfills its invariants or at least, in the case of an ENTITY, has its identity intact.

</template>
<template #vi>

Dù chúng ta có một factory (FACTORY) phức tạp cho Cargo, hay dùng một Cargo khác làm FACTORY như trong kịch bản "Khách hàng quen", chúng ta vẫn cần có một constructor nguyên thủy. Chúng ta muốn constructor tạo ra một đối tượng thỏa mãn các bất biến của nó hoặc ít nhất, trong trường hợp là entity (ENTITY), có danh tính nguyên vẹn.

</template>
</Parallel>

<Parallel>
<template #en>

Given these decisions, we might create a FACTORY method on Cargo such as this:

</template>
<template #vi>

Với những quyết định này, chúng ta có thể tạo một FACTORY method trên Cargo như sau:

</template>
</Parallel>

<Parallel>
<template #en>

public Cargo copyPrototype(String newTrackingID)

</template>
<template #vi>

public Cargo copyPrototype(String newTrackingID)

</template>
</Parallel>

<Parallel>
<template #en>

Or we might make a method on a standalone FACTORY such as this:

</template>
<template #vi>

Hoặc chúng ta có thể tạo một method trên FACTORY độc lập như sau:

</template>
</Parallel>

<Parallel>
<template #en>

public Cargo newCargo(Cargo prototype, String newTrackingID)

</template>
<template #vi>

public Cargo newCargo(Cargo prototype, String newTrackingID)

</template>
</Parallel>

<Parallel>
<template #en>

A standalone FACTORY could also encapsulate the process of obtaining a new (automatically generated) ID for a new Cargo, in which case it would need only one argument:

</template>
<template #vi>

FACTORY độc lập cũng có thể đóng gói quy trình lấy một ID mới (được sinh tự động) cho Cargo mới, trong trường hợp đó chỉ cần một tham số:

</template>
</Parallel>

<Parallel>
<template #en>

public Cargo newCargo(Cargo prototype)

</template>
<template #vi>

public Cargo newCargo(Cargo prototype)

</template>
</Parallel>

<Parallel>
<template #en>

The result returned from any of these FACTORIES would be the same: a Cargo with an empty Delivery History, and a null Delivery Specification.

</template>
<template #vi>

Kết quả trả về từ bất kỳ FACTORY nào trong số này đều giống nhau: một Cargo với Delivery History trống và Delivery Specification null.

</template>
</Parallel>

<Parallel>
<template #en>

The two-way association between Cargo and Delivery History means that neither Cargo nor Delivery History is complete without pointing to its counterpart, so they must be created together. Remember that Cargo is the root of the AGGREGATE that includes Delivery History. Therefore, we can allow Cargo's constructor or FACTORY to create a Delivery History. The Delivery History constructor will take a Cargo as an argument. The result would be something like this:

</template>
<template #vi>

Quan hệ hai chiều giữa Cargo và Delivery History có nghĩa là cả Cargo lẫn Delivery History đều chưa hoàn chỉnh nếu không trỏ đến đối tác của mình, vì vậy chúng phải được tạo cùng nhau. Hãy nhớ rằng Cargo là root của AGGREGATE bao gồm Delivery History. Do đó, chúng ta có thể cho phép constructor hoặc FACTORY của Cargo tạo một Delivery History. Constructor của Delivery History sẽ nhận một Cargo làm tham số. Kết quả sẽ là:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public Cargo(String id) {
    trackingID = id;
    deliveryHistory = new DeliveryHistory(this);
    customerRoles = new HashMap();
}
```

<Parallel>
<template #en>

The result is a new Cargo with a new Delivery History that points back to the Cargo. The Delivery History constructor is used exclusively by its AGGREGATE root, namely Cargo, so that the composition of Cargo is encapsulated.

</template>
<template #vi>

Kết quả là một Cargo mới với Delivery History mới trỏ ngược về Cargo. Constructor của Delivery History chỉ được dùng bởi root AGGREGATE của nó, tức là Cargo, để thành phần cấu tạo của Cargo được đóng gói.

</template>
</Parallel>

<BiHeading anchor="object-creation-s2" en="Adding a Handling Event" vi="Adding a Handling Event" />

<Parallel>
<template #en>

Each time the cargo is handled in the real world, some user will enter a Handling Event using the Incident Logging Application.

</template>
<template #vi>

Mỗi lần hàng hóa được xử lý trong thực tế, một người dùng nào đó sẽ nhập một Handling Event qua Incident Logging Application.

</template>
</Parallel>

<Parallel>
<template #en>

Every class must have primitive constructors. Because the Handling Event is an ENTITY, all attributes that define its identity must be passed to the constructor. As discussed previously, the Handling Event is uniquely identified by the combination of the ID of its Cargo, the completion time, and the event type. The only other attribute of Handling Event is the association to a Carrier Movement, which some types of Handling Events don't even have. A basic constructor that creates a valid Handling Event would be:

</template>
<template #vi>

Mọi lớp đều phải có constructor nguyên thủy. Vì Handling Event là một entity (ENTITY), tất cả các thuộc tính xác định danh tính của nó phải được truyền vào constructor. Như đã thảo luận, Handling Event được nhận dạng duy nhất bằng sự kết hợp của ID của Cargo, thời gian hoàn thành và loại sự kiện. Thuộc tính duy nhất còn lại của Handling Event là quan hệ kết hợp với Carrier Movement, và một số loại Handling Event thậm chí không có thuộc tính này. Một constructor cơ bản tạo ra một Handling Event hợp lệ sẽ là:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public HandlingEvent(Cargo c, String eventType, Date timeStamp) {
    handled = c;
    type = eventType;
    completionTime = timeStamp;
}
```

<Parallel>
<template #en>

Nonidentifying attributes of an ENTITY can usually be added later. In this case, all attributes of the Handling Event are going to be set in the initial transaction and never altered (except possibly for correcting a data-entry error), so it could be convenient, and make client code more expressive, to add a simple FACTORY METHOD to Handling Event for each event type, taking all the necessary arguments. For example, a "loading event" does involve a Carrier Movement:

</template>
<template #vi>

Các thuộc tính không xác định danh tính của entity (ENTITY) thường có thể được thêm sau. Trong trường hợp này, tất cả các thuộc tính của Handling Event sẽ được đặt trong giao dịch ban đầu và không bao giờ thay đổi (trừ trường hợp sửa lỗi nhập liệu), vì vậy có thể thuận tiện hơn và làm cho code phía client biểu đạt hơn khi thêm một FACTORY METHOD đơn giản vào Handling Event cho từng loại sự kiện, nhận tất cả các tham số cần thiết. Ví dụ, một "sự kiện xếp hàng" liên quan đến một Carrier Movement:

</template>
</Parallel>

<CodeCaption en="Code" vi="Mã lệnh" />

```
public static HandlingEvent newLoading( Cargo c, CarrierMovement loadedOnto, Date timeStamp) {
    HandlingEvent result = new HandlingEvent(c, LOADING_EVENT, timeStamp);
    result.setCarrierMovement(loadedOnto);
    return result;
}
```

<Parallel>
<template #en>

<FigRef figs="7.5">Figure 7.5</FigRef> Adding a Handling Event requires inserting it into a Delivery History.

</template>
<template #vi>

<FigRef figs="7.5">Hình 7.5</FigRef> Thêm một Handling Event yêu cầu chèn nó vào Delivery History.

</template>
</Parallel>

<Parallel>
<template #en>

The Handling Event in the model is an abstraction that might encapsulate a variety of specialized Handling Event classes, ranging from loading and unloading to sealing, storing, and other activities not related to Carriers. They might be implemented as multiple subclasses or have complicated initialization-or both. By adding FACTORY METHODS to the base class (Handling Event) for each type, instance creation is abstracted, freeing the client from knowledge of the implementation. The FACTORY is responsible for knowing what class was to be instantiated and how it should be initialized.

</template>
<template #vi>

Handling Event trong model là một sự trừu tượng hóa có thể đóng gói nhiều lớp Handling Event chuyên biệt, từ xếp hàng và dỡ hàng đến niêm phong, lưu kho và các hoạt động khác không liên quan đến Carrier. Chúng có thể được cài đặt dưới dạng nhiều lớp con hoặc có quy trình khởi tạo phức tạp — hoặc cả hai. Bằng cách thêm FACTORY METHOD vào lớp cơ sở (Handling Event) cho từng loại, việc tạo instance được trừu tượng hóa, giải phóng client khỏi việc phải biết chi tiết cài đặt. FACTORY chịu trách nhiệm biết lớp nào cần được khởi tạo và cách khởi tạo nó.

</template>
</Parallel>

<Parallel>
<template #en>

Unfortunately, the story isn't quite that simple. The cycle of references, from Cargo to Delivery History to History Event and back to Cargo, complicates instance creation. The Delivery History holds a collection of Handling Events relevant to its Cargo, and the new object must be added to this collection as part of the transaction. If this back-pointer were not created, the objects would be inconsistent.

</template>
<template #vi>

Thật không may, câu chuyện không đơn giản như vậy. Chu kỳ tham chiếu, từ Cargo đến Delivery History đến Handling Event rồi quay lại Cargo, làm phức tạp việc tạo instance. Delivery History chứa một collection các Handling Event liên quan đến Cargo của nó, và đối tượng mới phải được thêm vào collection này như một phần của giao dịch. Nếu không tạo con trỏ ngược này, các đối tượng sẽ không nhất quán.

</template>
</Parallel>

<figure id="fig-7-5" data-figs="7.5">
  <img src="/figs/ch07/fig-7-5.png" alt="Fig. 7.5" />
  <figcaption><strong>Fig. 7.5</strong> Adding a Handling Event requires inserting it into a Delivery History.<br><strong>Hình 7.5</strong> Thêm một Handling Event yêu cầu chèn nó vào Delivery History.</figcaption>
</figure>

<Parallel>
<template #en>

Creation of the back-pointer could be encapsulated in the FACTORY (and kept in the domain layer where it belongs), but now we'll look at an alternative design that eliminates this awkward interaction altogether.

</template>
<template #vi>

Việc tạo con trỏ ngược có thể được đóng gói trong FACTORY (và giữ trong tầng domain nơi nó thuộc về), nhưng bây giờ chúng ta sẽ xem xét một thiết kế thay thế loại bỏ hoàn toàn sự tương tác phức tạp này.

</template>
</Parallel>
