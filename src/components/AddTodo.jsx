import React from "react";
import * as Yup from "yup";
import { Field, Form, Formik } from "formik";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, modifyTodo } from "../redux/slices/todoSlice";
import { Link, useNavigate, useParams } from "react-router-dom";

const AddTodo = () => {
  const { todoId } = useParams();
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const editingTodo = todos.find((todo) => todo.id === todoId); // ← Find todo to edit

  const getValidationSchemas = () => {
    return Yup.object().shape({
      title: Yup.string(),
      text: Yup.string()
        .required("Todo text is required")
        .min(3, "At least 3 characters"),
    });
  };
  const onSubmit = async (values, { resetForm, setSubmitting }) => {
    try {
      if (editingTodo) {
        // Edit mode
        dispatch(
          modifyTodo({
            id: todoId,
            title: values.title,
            text: values.text,
            completed: editingTodo.completed, // Preserve completion status
          }),
        );
      } else {
        dispatch(addTodo({ text: values.text, title: values.title })); // Dispatch to Redux
      }
      resetForm(); // Clear form
      setSubmitting(false);
      navigate("/"); // ← Redirect to homepage
    } catch (error) {
      console.log(error, "Error");
      setSubmitting(false);
    }
  };
  return (
    // <div className="border-solid border-2 rounded-s border-gray-500">
    //   <div>Add Todos</div>
    //   <Formik
    //     initialValues={initialValues}
    //     validationSchema={getValidationSchemas()}
    //     onSubmit={onSubmit}
    //     enableReinitialize
    //   >
    //     {({ errors, touched, isSubmitting, setFieldValue, values, dirty }) => (
    //       <Form>
    //         <div>

    //         </div>
    //       </Form>
    //     )}
    //   </Formik>
    // </div>
    <>
      <div className="p-4">
        <div className="font-semibold flex justify-start text-2xl mb-2">
          {todoId ? "View/Edit Todo" : "Add Todos"}
        </div>
        <Formik
          initialValues={{
            title: editingTodo?.title || "",
            text: editingTodo?.text || "",
          }}
          validationSchema={getValidationSchemas()}
          onSubmit={onSubmit}
          enableReinitialize
        >
          {({
            errors,
            touched,
            isSubmitting,
            handleChange,
            handleBlur,
            values,
          }) => (
            <Form>
              <div className="mb-4">
                <div className="font-semibold text-xl">Title</div>
                <Field
                  as="input"
                  type="text"
                  name="title"
                  placeholder="Enter todo title..."
                  className="w-full p-2 border rounded mb-2"
                  value={values.title}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {errors.title && touched.title && (
                  <div className="text-red-500 text-sm">{errors.title}</div>
                )}
                <div className="font-semibold text-xl">Description</div>
                <Field
                  as="input"
                  type="text"
                  name="text"
                  placeholder="Enter todo text..."
                  className="w-full p-2 border rounded mb-2"
                  value={values.text}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  disabled={isSubmitting}
                />
                {errors.text && touched.text && (
                  <div className="text-red-500 text-sm">{errors.text}</div>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting || !values.text.trim()}
                className="mx-1  h-10 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:opacity-50"
              >
                {todoId
                  ? isSubmitting
                    ? "Updating..."
                    : "Update"
                  : isSubmitting
                    ? "Adding..."
                    : "Add Todo"}
              </button>
              <Link
                to="/"
                className="mx-1 h-10 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 font-medium"
              >
                Cancel
              </Link>
            </Form>
          )}
        </Formik>
      </div>
    </>
  );
};
export default AddTodo;
