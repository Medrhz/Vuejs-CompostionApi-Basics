const { createApp, ref, reactive, onMounted, onBeforeMount, onBeforeUpdate, onUpdated, computed, watch } = Vue;
//⚙️Reactivity system (ref / reactive)

createApp({
  setup() {
    //ref
    const name = ref("");
    const age = ref("");
    const newSkill = ref("");

    // reactive
    const obj = reactive({
      firstName: "",
      lastName: "",
      age: 0,
      skills: ["java", "php", "python"],
    });

    const showSkills = () => {
      obj.skills.forEach((skill) => {
        console.log(skill);
      });
    };

    const handelNewSkill = (newSkill) => {
      console.log(newSkill);
      obj.skills = [...obj.skills, newSkill];
    };
    return { name, age, obj, showSkills, handelNewSkill, newSkill };
  },
}).mount("#reactiveApp");

// setup and hooks life cycle
createApp({
  setup() {
    //1-Props & Emits
    //2-State (ref / reactive)

    //3-Computed properties
    //4-Watch / watchEffect
    //5-Lifecycle Hooks
    onBeforeMount(() => {
      console.log("before component mounted");
    });
    onMounted(() => {
      console.log("component is mounted");
    });
    onBeforeUpdate(() => {
      console.log("on before update");
      console.log(name.value);
    });
    onUpdated(() => {
      console.log("on update");
      console.log(name.value);
    });
    //6-Methods / Functions
    //7-Return
    return { name };
  },
}).mount("#setupApp");
// 🧠 computed and watch
createApp({
  setup() {
    // 1) Props & Emits
    // 2) State (ref / reactive)
    const name = ref("");
    const user = reactive({
      firstName: "",
      lastName: "",
      email: "",
    });
    const items = reactive([
      { id: 1, title: "product 1" },
      { id: 2, title: "product 2" },
      { id: 3, title: "product 3" },
      { id: 4, title: "product 4" },
      { id: 5, title: "product 5" },
      { id: 5, title: "product 5" },
      { id: 5, title: "product 5" },
    ]);
    // 3) Computed properties
    const lengthItems = computed(() => {
      return items.length;
    });

    const fullName = computed(() => {
      return user.firstName + " " + user.lastName;
    });
    // 4) Watch / watchEffect
    watch(user.email, (newValue, oldValue) => {
      console.log(`email change from ${oldValue} to ${newValue}`);
      if (user.email.include("@")) {
        console.log("email invalid");
      }
    });
    // 5) Lifecycle Hooks
    // 6) Methods / Functions

    return { lengthItems, user, fullName };
  },
}).mount("#computedWatchApp");
